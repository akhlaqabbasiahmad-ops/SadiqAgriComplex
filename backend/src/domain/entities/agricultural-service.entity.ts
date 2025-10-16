export class FieldVisit {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly farmLocation: string,
    public readonly farmSize: number, // in acres
    public readonly cropType: string,
    public readonly visitPurpose: string,
    public readonly preferredDate: Date,
    public readonly scheduledDate: Date | null,
    public readonly contactNumber: string,
    public readonly additionalNotes: string,
    public readonly expertId: string | null,
    public readonly expertName: string | null,
    public readonly status: FieldVisitStatus,
    public readonly price: number,
    public readonly duration: string, // e.g., "2-3 hours"
    public readonly reportUrl: string | null,
    public readonly recommendations: string[] = [],
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  public update(updates: Partial<Omit<FieldVisit, 'id' | 'userId' | 'createdAt'>>): FieldVisit {
    return new FieldVisit(
      this.id,
      this.userId,
      updates.farmLocation ?? this.farmLocation,
      updates.farmSize ?? this.farmSize,
      updates.cropType ?? this.cropType,
      updates.visitPurpose ?? this.visitPurpose,
      updates.preferredDate ?? this.preferredDate,
      updates.scheduledDate ?? this.scheduledDate,
      updates.contactNumber ?? this.contactNumber,
      updates.additionalNotes ?? this.additionalNotes,
      updates.expertId ?? this.expertId,
      updates.expertName ?? this.expertName,
      updates.status ?? this.status,
      updates.price ?? this.price,
      updates.duration ?? this.duration,
      updates.reportUrl ?? this.reportUrl,
      updates.recommendations ?? this.recommendations,
      this.createdAt,
      new Date(),
    );
  }

  public assignExpert(expertId: string, expertName: string): FieldVisit {
    return this.update({ 
      expertId, 
      expertName, 
      status: FieldVisitStatus.ASSIGNED 
    });
  }

  public schedule(scheduledDate: Date): FieldVisit {
    return this.update({ 
      scheduledDate, 
      status: FieldVisitStatus.SCHEDULED 
    });
  }

  public complete(reportUrl: string, recommendations: string[]): FieldVisit {
    return this.update({ 
      reportUrl, 
      recommendations, 
      status: FieldVisitStatus.COMPLETED 
    });
  }

  public cancel(reason?: string): FieldVisit {
    return this.update({ 
      status: FieldVisitStatus.CANCELLED,
      additionalNotes: this.additionalNotes + (reason ? ` | Cancelled: ${reason}` : '')
    });
  }
}

export enum FieldVisitStatus {
  PENDING = 'pending',
  ASSIGNED = 'assigned',
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export class DiagnosticService {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly serviceType: DiagnosticType,
    public readonly imageUrls: string[],
    public readonly description: string,
    public readonly cropType: string | null,
    public readonly farmLocation: string | null,
    public readonly status: DiagnosticStatus,
    public readonly aiAnalysis: AIAnalysisResult | null,
    public readonly expertReview: ExpertReview | null,
    public readonly recommendations: string[] = [],
    public readonly confidenceScore: number | null, // AI confidence 0-1
    public readonly priority: DiagnosticPriority,
    public readonly price: number,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  public update(updates: Partial<Omit<DiagnosticService, 'id' | 'userId' | 'createdAt'>>): DiagnosticService {
    return new DiagnosticService(
      this.id,
      this.userId,
      updates.serviceType ?? this.serviceType,
      updates.imageUrls ?? this.imageUrls,
      updates.description ?? this.description,
      updates.cropType ?? this.cropType,
      updates.farmLocation ?? this.farmLocation,
      updates.status ?? this.status,
      updates.aiAnalysis ?? this.aiAnalysis,
      updates.expertReview ?? this.expertReview,
      updates.recommendations ?? this.recommendations,
      updates.confidenceScore ?? this.confidenceScore,
      updates.priority ?? this.priority,
      updates.price ?? this.price,
      this.createdAt,
      new Date(),
    );
  }

  public addAIAnalysis(analysis: AIAnalysisResult, confidence: number): DiagnosticService {
    return this.update({ 
      aiAnalysis: analysis,
      confidenceScore: confidence,
      status: confidence > 0.8 ? DiagnosticStatus.AI_ANALYZED : DiagnosticStatus.NEEDS_EXPERT_REVIEW
    });
  }

  public addExpertReview(review: ExpertReview): DiagnosticService {
    return this.update({ 
      expertReview: review,
      status: DiagnosticStatus.EXPERT_REVIEWED
    });
  }

  public complete(finalRecommendations: string[]): DiagnosticService {
    return this.update({ 
      recommendations: finalRecommendations,
      status: DiagnosticStatus.COMPLETED
    });
  }
}

export enum DiagnosticType {
  PEST_IDENTIFICATION = 'pest_identification',
  DISEASE_DETECTION = 'disease_detection',
  SOIL_ANALYSIS = 'soil_analysis',
  CROP_HEALTH = 'crop_health',
  NUTRIENT_DEFICIENCY = 'nutrient_deficiency',
}

export enum DiagnosticStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  AI_ANALYZED = 'ai_analyzed',
  NEEDS_EXPERT_REVIEW = 'needs_expert_review',
  EXPERT_REVIEWED = 'expert_reviewed',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum DiagnosticPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export interface AIAnalysisResult {
  detectedIssue: string;
  issueType: string;
  severity: string;
  affectedArea: number; // percentage
  possibleCauses: string[];
  immediateActions: string[];
  processingTime: number; // seconds
}

export interface ExpertReview {
  expertId: string;
  expertName: string;
  reviewNotes: string;
  agreesWithAI: boolean;
  finalDiagnosis: string;
  treatmentPlan: string[];
  followUpRequired: boolean;
  reviewDate: Date;
}