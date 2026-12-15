import {
  Bell,
  Users,
  UserRound,
  UserPlus,
  UserMinus,
  UserCheck,
  UserRoundPen,
  Clock,
  Check,
  X,
  BookOpen,
  FileText,
  MessageCircle,
  ThumbsUp,
  Trash2,
  Pencil,
  Send,
  LoaderCircle,
  TrendingUp,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronsRight,
  ArrowRight,
  ArrowLeft,
  Mail,
  CalendarDays,
  Trophy,
  Crown,
  Gem,
  Quote,
  Info,
  TriangleAlert,
  Heart,
  PenLine,
  PlusCircle,
  RefreshCw,
} from "lucide-react";
const icons = {
  bell: Bell,
  users: Users,
  "user-friends": Users,
  "user-plus": UserPlus,
  "user-minus": UserMinus,
  "user-check": UserCheck,
  "user-clock": Clock,
  "user-edit": UserRoundPen,
  "user-slash": UserRound,
  "user-astronaut": UserRound,
  check: Check,
  "circle-check": Check,
  xmark: X,
  times: X,
  book: BookOpen,
  "file-lines": FileText,
  comment: MessageCircle,
  "thumbs-up": ThumbsUp,
  trash: Trash2,
  "pen-to-square": Pencil,
  "pen-nib": PenLine,
  "paper-plane": Send,
  spinner: LoaderCircle,
  "circle-notch": LoaderCircle,
  "arrow-trend-up": TrendingUp,
  "chart-line": TrendingUp,
  "magnifying-glass": Search,
  "angle-down": ChevronDown,
  "angle-up": ChevronUp,
  "angles-right": ChevronsRight,
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  plus: PlusCircle,
  pencil: Pencil,
  "folder-open": FileText,
  envelope: Mail,
  calendar: CalendarDays,
  trophy: Trophy,
  crown: Crown,
  gem: Gem,
  "quote-left": Quote,
  "circle-info": Info,
  "triangle-exclamation": TriangleAlert,
  heart: Heart,
  "plus-circle": PlusCircle,
  "arrows-rotate": RefreshCw,
};
export default function ForumIcon({ className = "", ...props }) {
  const key = className
    .split(" ")
    .map((name) => name.replace(/^fa-/, ""))
    .find((name) => icons[name]);
  const Icon = icons[key] || Info;
  return (
    <Icon
      size={16}
      strokeWidth={1.5}
      className={"forum-icon " + className}
      aria-hidden="true"
      {...props}
    />
  );
}
