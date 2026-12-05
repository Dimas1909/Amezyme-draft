import React from 'react';
import {
  Droplets,
  Layers,
  Apple,
  Sprout,
  Sparkles,
  ShieldCheck,
  Recycle,
  SprayCan,
  Shirt,
  Utensils,
  Bath,
  Home,
  Leaf,
  Check,
  X,
  ArrowUpRight,
  SlidersHorizontal,
  ShoppingBag,
  Printer,
  Download,
  Upload,
  RotateCcw,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Plus,
  Minus,
  Calculator,
  Eye,
  PenLine,
  Image as ImageIcon,
  BookOpen,
  Sun,
  Moon,
  Menu,
  Truck,
  Copy,
  Share2,
  FileText,
  Volume2,
  VolumeX,
  AlertCircle,
} from 'lucide-react';

function InstagramStrokeIcon({ size = 20, strokeWidth = 1.5, className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const ICON_MAP = {
  droplets: Droplets,
  layers: Layers,
  apple: Apple,
  sprout: Sprout,
  sparkles: Sparkles,
  'shield-check': ShieldCheck,
  recycle: Recycle,
  'spray-can': SprayCan,
  shirt: Shirt,
  utensils: Utensils,
  bath: Bath,
  home: Home,
  leaf: Leaf,
  check: Check,
  x: X,
  'arrow-up-right': ArrowUpRight,
  sliders: SlidersHorizontal,
  bag: ShoppingBag,
  printer: Printer,
  download: Download,
  upload: Upload,
  reset: RotateCcw,
  pin: MapPin,
  phone: Phone,
  mail: Mail,
  instagram: InstagramStrokeIcon,
  'chevron-down': ChevronDown,
  plus: Plus,
  minus: Minus,
  calculator: Calculator,
  eye: Eye,
  pen: PenLine,
  image: ImageIcon,
  book: BookOpen,
  sun: Sun,
  moon: Moon,
  menu: Menu,
  truck: Truck,
  copy: Copy,
  share: Share2,
  receipt: FileText,
  'volume-on': Volume2,
  'volume-off': VolumeX,
  alert: AlertCircle,
};

export default function IconMinimal({
  name,
  size = 20,
  strokeWidth = 1.5,
  className = '',
  style = {},
}) {
  const IconComp = ICON_MAP[name] || Leaf;
  return (
    <IconComp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      style={style}
    />
  );
}
