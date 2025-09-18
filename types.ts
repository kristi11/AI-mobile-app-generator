
export interface UserInputs {
  businessType: string;
  customerProblem: string;
  businessGoal: string;
}

export interface KeyFeature {
  name: string;
  description: string;
}

export interface LoyaltyProgram {
  name: string;
  description: string;
}

export interface PushNotification {
  idea: string;
  description: string;
}

export interface AppConcept {
  appName: string;
  keyFeatures: KeyFeature[];
  loyaltyProgram: LoyaltyProgram;
  engagementStrategy: string;
  pushNotifications: PushNotification[];
}
