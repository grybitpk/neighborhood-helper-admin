export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  neighborhood?: string;
  isVerified: boolean;
  isSuspended: boolean;
  isBanned: boolean;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
}

export type UserRole = 'user' | 'moderator' | 'support' | 'super_admin';

export type RequestStatus = 'active' | 'in_progress' | 'completed' | 'cancelled';
export type UrgencyLevel = 'low' | 'medium' | 'high';

export interface Request {
  id: number;
  userId: number;
  title: string;
  description: string;
  category: string;
  location: string;
  urgencyLevel: UrgencyLevel;
  status: RequestStatus;
  isApproved: boolean;
  isFlagged: boolean;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
  user?: User;
}

export type OfferStatus = 'pending' | 'accepted' | 'declined' | 'completed';

export interface Offer {
  id: number;
  userId: number;
  requestId: number;
  message?: string;
  status: OfferStatus;
  createdAt: string;
  updatedAt: string;
  user?: User;
  request?: Request;
}

export type ReportStatus = 'pending' | 'reviewing' | 'resolved' | 'dismissed';
export type ReportedContentType = 'user' | 'request' | 'offer' | 'message';

export interface Report {
  id: number;
  reporterId: number;
  reportedUserId: number;
  reportedContentType: ReportedContentType;
  reportedContentId: number;
  reason: string;
  description?: string;
  status: ReportStatus;
  reviewedBy?: number;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  reporter?: User;
  reportedUser?: User;
  reviewer?: User;
}

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface SupportTicket {
  id: number;
  userId?: number;
  subject: string;
  description: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: number;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  user?: User;
  assignee?: User;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
  expiresAt?: string;
}

export interface ActivityLog {
  id: number;
  userId?: number;
  action: string;
  resourceType?: string;
  resourceId?: number;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
  user?: User;
}

export interface DashboardStats {
  totalUsers: {
    count: number;
    growth: number;
  };
  activeRequests: {
    count: number;
    growth: number;
  };
  completedHelps: {
    count: number;
  };
  pendingReports: {
    count: number;
  };
}

export interface ChartDataPoint {
  date: string;
  count: number;
}

export interface ActivityChartData {
  userRegistrations: ChartDataPoint[];
  requests: ChartDataPoint[];
  completedHelps: ChartDataPoint[];
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data?: T;
  message: string;
  error?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: PaginationInfo;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}
