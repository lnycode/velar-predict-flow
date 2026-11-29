export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      ai_predictions: {
        Row: {
          actual_outcome: boolean | null
          confidence: number
          created_at: string
          id: string
          predicted_for: string
          prediction_factors: Json | null
          prediction_type: string
          risk_level: number
          user_id: string
          weather_data: Json | null
        }
        Insert: {
          actual_outcome?: boolean | null
          confidence: number
          created_at?: string
          id?: string
          predicted_for: string
          prediction_factors?: Json | null
          prediction_type: string
          risk_level: number
          user_id: string
          weather_data?: Json | null
        }
        Update: {
          actual_outcome?: boolean | null
          confidence?: number
          created_at?: string
          id?: string
          predicted_for?: string
          prediction_factors?: Json | null
          prediction_type?: string
          risk_level?: number
          user_id?: string
          weather_data?: Json | null
        }
        Relationships: []
      }
      email_notifications: {
        Row: {
          content: string
          id: string
          metadata: Json | null
          notification_type: string
          sent_at: string | null
          status: string | null
          subject: string
          user_id: string
        }
        Insert: {
          content: string
          id?: string
          metadata?: Json | null
          notification_type: string
          sent_at?: string | null
          status?: string | null
          subject: string
          user_id: string
        }
        Update: {
          content?: string
          id?: string
          metadata?: Json | null
          notification_type?: string
          sent_at?: string | null
          status?: string | null
          subject?: string
          user_id?: string
        }
        Relationships: []
      }
      migraine_entries: {
        Row: {
          created_at: string | null
          cycle_day: number | null
          duration: number | null
          effectiveness: number | null
          forecast_match: boolean | null
          humidity: number | null
          id: string
          intensity: number | null
          location: string | null
          medication_taken: string | null
          note: string | null
          pressure: number | null
          severity: number | null
          temperature: number | null
          trigger_detected: boolean | null
          user_id: string
          weather_type: string | null
        }
        Insert: {
          created_at?: string | null
          cycle_day?: number | null
          duration?: number | null
          effectiveness?: number | null
          forecast_match?: boolean | null
          humidity?: number | null
          id?: string
          intensity?: number | null
          location?: string | null
          medication_taken?: string | null
          note?: string | null
          pressure?: number | null
          severity?: number | null
          temperature?: number | null
          trigger_detected?: boolean | null
          user_id: string
          weather_type?: string | null
        }
        Update: {
          created_at?: string | null
          cycle_day?: number | null
          duration?: number | null
          effectiveness?: number | null
          forecast_match?: boolean | null
          humidity?: number | null
          id?: string
          intensity?: number | null
          location?: string | null
          medication_taken?: string | null
          note?: string | null
          pressure?: number | null
          severity?: number | null
          temperature?: number | null
          trigger_detected?: boolean | null
          user_id?: string
          weather_type?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ai_predictions_enabled: boolean | null
          created_at: string
          current_medications: string | null
          cycle_length_days: number | null
          email: string
          email_notifications: boolean | null
          first_name: string | null
          id: string
          known_triggers: string | null
          last_name: string | null
          last_period_start: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string | null
          migraine_type: string | null
          subscription_active: boolean | null
          subscription_end: string | null
          subscription_tier: string | null
          timezone: string | null
          track_cycle: boolean | null
          updated_at: string
          user_id: string
          weather_alerts: boolean | null
          weather_sensitivity: string | null
        }
        Insert: {
          ai_predictions_enabled?: boolean | null
          created_at?: string
          current_medications?: string | null
          cycle_length_days?: number | null
          email: string
          email_notifications?: boolean | null
          first_name?: string | null
          id?: string
          known_triggers?: string | null
          last_name?: string | null
          last_period_start?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          migraine_type?: string | null
          subscription_active?: boolean | null
          subscription_end?: string | null
          subscription_tier?: string | null
          timezone?: string | null
          track_cycle?: boolean | null
          updated_at?: string
          user_id: string
          weather_alerts?: boolean | null
          weather_sensitivity?: string | null
        }
        Update: {
          ai_predictions_enabled?: boolean | null
          created_at?: string
          current_medications?: string | null
          cycle_length_days?: number | null
          email?: string
          email_notifications?: boolean | null
          first_name?: string | null
          id?: string
          known_triggers?: string | null
          last_name?: string | null
          last_period_start?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          migraine_type?: string | null
          subscription_active?: boolean | null
          subscription_end?: string | null
          subscription_tier?: string | null
          timezone?: string | null
          track_cycle?: boolean | null
          updated_at?: string
          user_id?: string
          weather_alerts?: boolean | null
          weather_sensitivity?: string | null
        }
        Relationships: []
      }
      shared_reports: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          payload: Json
          period_end: string
          period_start: string
          revoked: boolean
          title: string
          token: string
          user_id: string
          view_count: number
        }
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          payload: Json
          period_end: string
          period_start: string
          revoked?: boolean
          title?: string
          token: string
          user_id: string
          view_count?: number
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          payload?: Json
          period_end?: string
          period_start?: string
          revoked?: boolean
          title?: string
          token?: string
          user_id?: string
          view_count?: number
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          tier: string
          updated_at: string
          user_id: string
        }
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weekly_insights: {
        Row: {
          created_at: string
          id: string
          metrics: Json | null
          model: string | null
          period_end: string
          period_start: string
          summary: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          metrics?: Json | null
          model?: string | null
          period_end: string
          period_start: string
          summary: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metrics?: Json | null
          model?: string | null
          period_end?: string
          period_start?: string
          summary?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_shared_report: {
        Args: { _token: string }
        Returns: {
          created_at: string
          expires_at: string
          id: string
          payload: Json
          period_end: string
          period_start: string
          revoked: boolean
          title: string
          token: string
          user_id: string
          view_count: number
        }
        SetofOptions: {
          from: "*"
          to: "shared_reports"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
