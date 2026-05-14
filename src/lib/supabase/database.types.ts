export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: "learner" | "parent" | "educator" | "admin";
          accessibility_preferences: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: "learner" | "parent" | "educator" | "admin";
          accessibility_preferences?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          role?: "learner" | "parent" | "educator" | "admin";
          accessibility_preferences?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      ebooks: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          audience: "children" | "students" | "adults" | "special_needs";
          status: "draft" | "published" | "archived";
          price_cents: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          audience: "children" | "students" | "adults" | "special_needs";
          status?: "draft" | "published" | "archived";
          price_cents?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          slug?: string;
          description?: string | null;
          audience?: "children" | "students" | "adults" | "special_needs";
          status?: "draft" | "published" | "archived";
          price_cents?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          status: "pending" | "paid" | "failed" | "refunded";
          total_cents: number;
          provider_reference: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          status?: "pending" | "paid" | "failed" | "refunded";
          total_cents: number;
          provider_reference?: string | null;
          created_at?: string;
        };
        Update: {
          status?: "pending" | "paid" | "failed" | "refunded";
          provider_reference?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      learner_audience: "children" | "students" | "adults" | "special_needs";
      user_role: "learner" | "parent" | "educator" | "admin";
      content_status: "draft" | "published" | "archived";
      payment_status: "pending" | "paid" | "failed" | "refunded";
    };
    CompositeTypes: Record<string, never>;
  };
};
