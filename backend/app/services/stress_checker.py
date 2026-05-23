from datetime import datetime


def convert_time_to_minutes(time_text: str):
    """
    Converts time like '8:00 AM' into total minutes.
    Example: 8:00 AM becomes 480.
    """

    if not time_text:
        return None

    try:
        time_object = datetime.strptime(time_text.strip(), "%I:%M %p")
        return time_object.hour * 60 + time_object.minute
    except ValueError:
        return None


def check_schedule_stress(schedule_data: list) -> dict:
    """
    This function checks the schedule using simple stress rules.
    """

    issues = []
    suggestions = []
    classes_by_day = {}

    # Group classes by day
    for item in schedule_data:
        day = item.get("day")

        if day:
            classes_by_day.setdefault(day, []).append(item)

    # Analyze each day
    for day, classes in classes_by_day.items():

        # Rule 1: Too many classes in one day
        if len(classes) >= 5:
            issues.append(f"{day} has {len(classes)} classes, which may feel heavy.")
            suggestions.append(f"Use {day} for lighter tasks after class.")

        # Sort classes by start time
        sorted_classes = sorted(
            classes,
            key=lambda x: convert_time_to_minutes(x.get("start_time")) or 0
        )

        for index, current_class in enumerate(sorted_classes):
            start_minutes = convert_time_to_minutes(current_class.get("start_time"))
            end_minutes = convert_time_to_minutes(current_class.get("end_time"))

            if start_minutes is None or end_minutes is None:
                continue

            # Rule 2: Early class
            if start_minutes < 450:
                issues.append(f"{day} has an early class.")
                suggestions.append("Sleep earlier before days with early classes.")

            # Rule 3: Late class
            if end_minutes > 1140:
                issues.append(f"{day} has a late class.")
                suggestions.append("Avoid heavy study sessions after late classes.")

            # Rule 4: Long class
            duration = end_minutes - start_minutes

            if duration >= 240:
                issues.append(f"{day} has a long class: {current_class.get('subject')}.")
                suggestions.append("Take short breaks before and after long classes.")

            # Rule 5: Short break
            if index < len(sorted_classes) - 1:
                next_class = sorted_classes[index + 1]
                next_start = convert_time_to_minutes(next_class.get("start_time"))

                if next_start is None:
                    continue

                break_time = next_start - end_minutes

                if 0 <= break_time < 30:
                    issues.append(f"{day} has only {break_time} minutes break between classes.")
                    suggestions.append("Use short breaks for food, water, and rest.")

    # Decide stress level
    if len(issues) == 0:
        stress_level = "Low"
    elif len(issues) <= 3:
        stress_level = "Moderate"
    else:
        stress_level = "High"

    return {
        "stress_level": stress_level,
        "issues": issues,
        "suggestions": list(set(suggestions))
    }