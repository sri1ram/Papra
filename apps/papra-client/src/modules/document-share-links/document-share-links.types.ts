export type ShareLink = {
  id: string;
  documentId: string;
  organizationId: string;
  token: string;
  url: string;
  isPasswordProtected: boolean;
  isEnabled: boolean;
  expiresAt: Date | undefined;
  lastAccessedAt: Date | undefined;
  createdAt: Date | undefined;
  updatedAt: Date | undefined;
  // Only present on the organization-wide listing (joined from the document).
  documentName?: string;
};

export type PublicSharedDocument = {
  name: string;
  size: number;
  mimeType: string;
};
