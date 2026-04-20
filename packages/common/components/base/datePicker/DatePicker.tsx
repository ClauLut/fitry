import { format } from "date-fns";
import * as React from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import * as sc from "./DatePicker.sc";
import { useTranslation } from "react-i18next";

export type DatePickerProps = {
  value: Date | undefined;
  onChange: (value: Date | undefined) => void;
  required?: boolean;
};

export const DatePicker: React.FunctionComponent<DatePickerProps> = ({
  value,
  onChange,
  required,
}: DatePickerProps) => {
  const currentYear = new Date().getFullYear();
  const [datePickerOpen, setDatePickerOpen] = React.useState<boolean>(false);
  const ref = React.useRef();
  const { t } = useTranslation();
  useOutsideClick(ref, [() => setDatePickerOpen(false)]);

  return (
    <sc.Root>
      <TextField
        required={required}
        theme="green"
        label={t("profile.completeProfile.birthdate")}
        labelId={"date-picker-label"}
        name={"date-picker-label"}
        value={value ? format(value, "PP") : ""}
        onClick={() => setDatePickerOpen(true)}
        onChange={() => {}}
        id={"date-picker-container"}
      />
      {datePickerOpen && (
        <sc.DayPickerContainer ref={ref} id={"calender-container"}>
          <DayPicker
            mode="single"
            selected={value ?? new Date()}
            onSelect={onChange}
            required
            fromYear={currentYear - 100}
            toYear={currentYear}
            captionLayout={"dropdown"}
            onDayClick={() => setDatePickerOpen(false)}
          />
        </sc.DayPickerContainer>
      )}
    </sc.Root>
  );
};
