// Compatibility names backed by one Lucide icon set.
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Menu,
  BookOpen,
  Check,
  CircleCheck,
  ChevronDown,
  ClipboardList,
  Clock,
  Settings,
  MessagesSquare,
  Crown,
  Mail,
  CircleAlert,
  TriangleAlert,
  FileText,
  Headphones,
  Heart,
  Image,
  Layers,
  Lightbulb,
  List,
  LockKeyhole,
  Mic,
  Music,
  Newspaper,
  Pause,
  PenLine,
  Play,
  CircleHelp,
  Redo2,
  MessageSquareText,
  Save,
  LogOut,
  LoaderCircle,
  SkipBack,
  SkipForward,
  LayoutDashboard,
  X,
  CircleX,
  Trash2,
  Trophy,
  Undo2,
  UserRound,
  ShieldCheck,
  Users,
  Volume2,
} from "lucide-react";
const adapt = (Icon) =>
  function InterfaceIcon({ size = "1em", strokeWidth = 1.5, ...props }) {
    return <Icon size={size} strokeWidth={strokeWidth} {...props} />;
  };
export const FaAngleLeft = adapt(ChevronLeft);
export const FaAngleRight = adapt(ChevronRight);
export const FaArrowLeft = adapt(ArrowLeft);
export const FaBars = adapt(Menu);
export const FaBook = adapt(BookOpen);
export const FaBookOpen = adapt(BookOpen);
export const FaCheck = adapt(Check);
export const FaCheckCircle = adapt(CircleCheck);
export const FaChevronDown = adapt(ChevronDown);
export const FaClipboardList = adapt(ClipboardList);
export const FaClock = adapt(Clock);
export const FaCog = adapt(Settings);
export const FaComments = adapt(MessagesSquare);
export const FaCrown = adapt(Crown);
export const FaEnvelope = adapt(Mail);
export const FaExclamationCircle = adapt(CircleAlert);
export const FaExclamationTriangle = adapt(TriangleAlert);
export const FaFileAlt = adapt(FileText);
export const FaHeadphones = adapt(Headphones);
export const FaHeart = adapt(Heart);
export const FaImage = adapt(Image);
export const FaLayerGroup = adapt(Layers);
export const FaLightbulb = adapt(Lightbulb);
export const FaList = adapt(List);
export const FaListUl = adapt(List);
export const FaLock = adapt(LockKeyhole);
export const FaMicrophone = adapt(Mic);
export const FaMusic = adapt(Music);
export const FaNewspaper = adapt(Newspaper);
export const FaPause = adapt(Pause);
export const FaPen = adapt(PenLine);
export const FaPenFancy = adapt(PenLine);
export const FaPlay = adapt(Play);
export const FaQuestionCircle = adapt(CircleHelp);
export const FaRedo = adapt(Redo2);
export const FaRobot = adapt(MessageSquareText);
export const FaSave = adapt(Save);
export const FaSignOutAlt = adapt(LogOut);
export const FaSpinner = adapt(LoaderCircle);
export const FaStepBackward = adapt(SkipBack);
export const FaStepForward = adapt(SkipForward);
export const FaTachometerAlt = adapt(LayoutDashboard);
export const FaTimes = adapt(X);
export const FaTimesCircle = adapt(CircleX);
export const FaTrash = adapt(Trash2);
export const FaTrophy = adapt(Trophy);
export const FaUndo = adapt(Undo2);
export const FaUser = adapt(UserRound);
export const FaUserShield = adapt(ShieldCheck);
export const FaUsers = adapt(Users);
export const FaVolumeUp = adapt(Volume2);
