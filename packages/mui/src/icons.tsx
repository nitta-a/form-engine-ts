import type { BuilderActionIconType, QuestionType } from "@form-engine-ts/react";
import Add from "@mui/icons-material/Add";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import ArrowDropDown from "@mui/icons-material/ArrowDropDown";
import ArrowUpward from "@mui/icons-material/ArrowUpward";
import CheckBox from "@mui/icons-material/CheckBox";
import Close from "@mui/icons-material/Close";
import DateRange from "@mui/icons-material/DateRange";
import Delete from "@mui/icons-material/Delete";
import DragHandle from "@mui/icons-material/DragHandle";
import Edit from "@mui/icons-material/Edit";
import Email from "@mui/icons-material/Email";
import Link from "@mui/icons-material/Link";
import Numbers from "@mui/icons-material/Numbers";
import Phone from "@mui/icons-material/Phone";
import RadioButtonChecked from "@mui/icons-material/RadioButtonChecked";
import Schedule from "@mui/icons-material/Schedule";
import Settings from "@mui/icons-material/Settings";
import Star from "@mui/icons-material/Star";
import Subject from "@mui/icons-material/Subject";
import TextFields from "@mui/icons-material/TextFields";
import Translate from "@mui/icons-material/Translate";
import type { ReactNode } from "react";

export function muiDefaultIconResolver(actionType: BuilderActionIconType): ReactNode {
  switch (actionType) {
    case "moveUp":
      return <ArrowUpward fontSize="small" />;
    case "moveDown":
      return <ArrowDownward fontSize="small" />;
    case "delete":
      return <Delete fontSize="small" />;
    case "add":
      return <Add fontSize="small" />;
    case "edit":
      return <Edit fontSize="small" />;
    case "settings":
      return <Settings fontSize="small" />;
    case "translate":
      return <Translate fontSize="small" />;
    case "close":
      return <Close fontSize="small" />;
    case "dragHandle":
      return <DragHandle fontSize="small" />;
  }
}

export function muiDefaultFieldTypeIcon(type: QuestionType): ReactNode {
  switch (type) {
    case "text":
      return <TextFields fontSize="small" />;
    case "textarea":
      return <Subject fontSize="small" />;
    case "number":
      return <Numbers fontSize="small" />;
    case "rating":
      return <Star fontSize="small" />;
    case "date":
      return <DateRange fontSize="small" />;
    case "time":
      return <Schedule fontSize="small" />;
    case "email":
      return <Email fontSize="small" />;
    case "tel":
      return <Phone fontSize="small" />;
    case "url":
      return <Link fontSize="small" />;
    case "select":
      return <ArrowDropDown fontSize="small" />;
    case "multi-select":
      return <CheckBox fontSize="small" />;
    case "checkbox":
      return <CheckBox fontSize="small" />;
    case "radio":
      return <RadioButtonChecked fontSize="small" />;
  }
}
