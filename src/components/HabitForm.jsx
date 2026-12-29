import { useState } from "react";

import {
  Footprints,
  Droplets,
  BookOpen,
  Flower2,
  CodeXml,
  Dumbbell,
  Moon,
  Heart,
  Coffee,
  Music,
  Brain,
  Bike,
  Target,
  Check,
} from "lucide-react";

import { toast } from "sonner";


// Habit Icons

const icons = [
  { name: "Footprints", icon: Footprints },
  { name: "Droplets", icon: Droplets },
  { name: "BookOpen", icon: BookOpen },
  { name: "Flower2", icon: Flower2 },
  { name: "CodeXml", icon: CodeXml },
  { name: "Dumbbell", icon: Dumbbell },
  { name: "Moon", icon: Moon },
  { name: "Heart", icon: Heart },
  { name: "Coffee", icon: Coffee },
  { name: "Music", icon: Music },
  { name: "Brain", icon: Brain },
  { name: "Bike", icon: Bike },
  { name: "Target", icon: Target },
];


// Habit Colors

const colors = [
  { name: "blue", className: "bg-blue-600" },
  { name: "purple", className: "bg-purple-500" },
  { name: "pink", className: "bg-pink-500" },
  { name: "red", className: "bg-red-500" },
  { name: "orange", className: "bg-orange-500" },
  { name: "yellow", className: "bg-yellow-400" },
  { name: "green", className: "bg-green-500" },
  { name: "teal", className: "bg-teal-500" },
];


// Week Days

const weekDays = [
  { name: "Mon", value: 1 },
  { name: "Tue", value: 2 },
  { name: "Wed", value: 3 },
  { name: "Thu", value: 4 },
  { name: "Fri", value: 5 },
  { name: "Sat", value: 6 },
  { name: "Sun", value: 0 },
];


// Goal Units

const units = [
  "minutes",
  "hours",
  "pages",
  "glasses",
  "litres",
  "steps",
  "times",
  "kilometres",
];


function HabitForm({
  initialData,
  onSubmit,
  buttonText = "Create habit",
}) {

  // Form State

  const [formData, setFormData] = useState({
    name: initialData?.name ?? "",
    icon: initialData?.icon ?? "Footprints",
    color: initialData?.color ?? "blue",
    goal: initialData?.goal ?? 30,
    unit: initialData?.unit ?? "minutes",
    frequency: initialData?.frequency ?? "daily",
    days: initialData?.days ?? [],
  });


  // Update Form Fields

  const handleChange = (field, value) => {

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };


  // Select or Remove Week Days

  const handleDayToggle = (day) => {

    setFormData((prev) => {

      const isSelected = prev.days.includes(day);

      const updatedDays = isSelected
        ? prev.days.filter((item) => item !== day)
        : [...prev.days, day];

      return {
        ...prev,
        days: updatedDays,
      };
    });
  };


  // Form Submit

  const handleSubmit = (e) => {

    e.preventDefault();


    // Name Validation

    if (!formData.name.trim()) {
      toast.error("Please enter a habit name");
      return;
    }


    // Goal Validation

    if (Number(formData.goal) <= 0) {
      toast.error("Goal must be greater than zero");
      return;
    }


    // Week Days Validation

    if (
      formData.frequency === "specific" &&
      formData.days.length === 0
    ) {
      toast.error("Please select at least one day");
      return;
    }


    // Final Habit Data

    const habitData = {
      ...formData,
      name: formData.name.trim(),
      goal: Number(formData.goal),
      days:
        formData.frequency === "daily"
          ? []
          : formData.days,
    };


    onSubmit(habitData);
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mt-10 space-y-8"
    >

      {/* Habit Name */}

      <div>

        <label
          htmlFor="habitName"
          className="block text-base font-semibold mb-3"
        >
          Habit name
        </label>

        <input
          type="text"
          id="habitName"
          placeholder="e.g. Morning Walk"
          value={formData.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
          maxLength={50}
          className="input-field"
        />

      </div>


      {/* Icon Selection */}

      <div>

        <h3 className="text-base font-semibold mb-4">
          Choose an icon
        </h3>

        <div className="flex flex-wrap gap-3">

          {icons.map((item) => {

            const Icon = item.icon;

            const isSelected = formData.icon === item.name;

            return (
              <button
                key={item.name}
                type="button"
                title={item.name}
                aria-label={item.name}
                aria-pressed={isSelected}
                onClick={() =>
                  handleChange("icon", item.name)
                }
                className={`w-12 h-12 rounded-xl
                            flex items-center justify-center
                            border transition-all duration-200
                            ${
                              isSelected
                                ? "bg-primary text-white border-primary shadow-lg shadow-blue-500/20"
                                : "border-border dark:border-dark-border hover:border-primary hover:text-primary"
                            }`}
              >

                <Icon size={23} />

              </button>
            );
          })}

        </div>

      </div>


      {/* Color Selection */}

      <div>

        <h3 className="text-base font-semibold mb-4">
          Choose a color
        </h3>

        <div className="flex flex-wrap gap-4">

          {colors.map((color) => {

            const isSelected =
              formData.color === color.name;

            return (
              <button
                key={color.name}
                type="button"
                aria-label={color.name}
                aria-pressed={isSelected}
                onClick={() =>
                  handleChange("color", color.name)
                }
                className={`w-9 h-9 rounded-full
                            flex items-center justify-center
                            transition-transform duration-200
                            hover:scale-110
                            ${color.className}
                            ${
                              isSelected
                                ? "ring-2 ring-primary ring-offset-4 dark:ring-offset-dark-background"
                                : ""
                            }`}
              >

                {isSelected && (
                  <Check
                    size={19}
                    className="text-white"
                    strokeWidth={3}
                  />
                )}

              </button>
            );
          })}

        </div>

      </div>


      {/* Goal Selection */}

      <div>

        <label
          htmlFor="goal"
          className="block text-base font-semibold mb-3"
        >
          Daily goal
        </label>

        <div className="grid grid-cols-2 gap-4">

          <input
            type="number"
            id="goal"
            min="0.01"
            step="any"
            placeholder="30"
            value={formData.goal}
            onChange={(e) =>
              handleChange("goal", e.target.value)
            }
            className="input-field"
          />


          <select
            aria-label="Goal unit"
            value={formData.unit}
            onChange={(e) =>
              handleChange("unit", e.target.value)
            }
            className="input-field bg-white dark:bg-dark-card"
          >

            {units.map((unit) => (

              <option key={unit} value={unit}>
                {unit}
              </option>

            ))}

          </select>

        </div>

      </div>


      {/* Habit Frequency */}

      <div>

        <h3 className="text-base font-semibold mb-4">
          Repeat
        </h3>

        <div className="flex items-center gap-7">

          <label className="flex items-center gap-2 cursor-pointer">

            <input
              type="radio"
              name="frequency"
              value="daily"
              checked={formData.frequency === "daily"}
              onChange={() =>
                handleChange("frequency", "daily")
              }
              className="w-5 h-5 accent-primary"
            />

            <span className="text-sm font-medium">
              Daily
            </span>

          </label>


          <label className="flex items-center gap-2 cursor-pointer">

            <input
              type="radio"
              name="frequency"
              value="specific"
              checked={formData.frequency === "specific"}
              onChange={() =>
                handleChange("frequency", "specific")
              }
              className="w-5 h-5 accent-primary"
            />

            <span className="text-sm font-medium">
              Specific days
            </span>

          </label>

        </div>


        {/* Specific Week Days */}

        {formData.frequency === "specific" && (

          <div className="grid grid-cols-7 gap-1.5 sm:gap-3 mt-5">

            {weekDays.map((day) => {

              const isSelected =
                formData.days.includes(day.value);

              return (
                <button
                  key={day.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    handleDayToggle(day.value)
                  }
                  className={`py-3 rounded-lg
                              text-xs sm:text-sm
                              font-medium border
                              transition-all duration-200
                              ${
                                isSelected
                                  ? "bg-primary text-white border-primary"
                                  : "border-border dark:border-dark-border hover:border-primary"
                              }`}
                >

                  {day.name}

                </button>
              );
            })}

          </div>

        )}

      </div>


      {/* Submit Button */}

      <div
        className="pt-6 border-t border-border
                   dark:border-dark-border"
      >

        <button
          type="submit"
          className="primary-btn w-full py-4
                     text-base shadow-lg
                     shadow-blue-500/15"
        >

          {buttonText}

        </button>

      </div>

    </form>
  );
}


export default HabitForm;