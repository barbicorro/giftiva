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
      categories: {
        Row: {
          icon: string;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          icon: string;
          id?: string;
          name: string;
        };
        Update: {
          icon?: string;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      events: {
        Row: {
          created_at: string;
          date: string;
          description: string | null;
          guest_ids: string[];
          id: string;
          is_yearly: boolean;
          name: string;
          owner_id: string;
          photo_path: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          date: string;
          description?: string | null;
          guest_ids?: string[];
          id?: string;
          is_yearly?: boolean;
          name: string;
          owner_id?: string;
          photo_path?: string | null;
        };
        Update: {
          created_at?: string;
          date?: string;
          description?: string | null;
          guest_ids?: string[];
          id?: string;
          is_yearly?: boolean;
          name?: string;
          owner_id?: string;
          photo_path?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "events_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      friendships: {
        Row: {
          created_at: string;
          person_a: string;
          person_b: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          person_a: string;
          person_b: string;
        };
        Update: {
          created_at?: string;
          person_a?: string;
          person_b?: string;
        };
        Relationships: [
          {
            foreignKeyName: "friendships_person_a_fkey";
            columns: ["person_a"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "friendships_person_b_fkey";
            columns: ["person_b"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      gift_claims: {
        Row: {
          created_at: string;
          gift_id: string;
          person_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          gift_id: string;
          person_id?: string;
        };
        Update: {
          created_at?: string;
          gift_id?: string;
          person_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "gift_claims_gift_id_fkey";
            columns: ["gift_id"];
            isOneToOne: true;
            referencedRelation: "gifts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "gift_claims_person_id_fkey";
            columns: ["person_id"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      gifts: {
        Row: {
          added_by: string | null;
          category_id: string | null;
          created_at: string;
          id: string;
          is_featured: boolean;
          is_surprise: boolean;
          name: string;
          owner_id: string;
          photo_path: string | null;
          price: number | null;
          reason: string | null;
          received_as: string | null;
          received_at: string | null;
          search_text: string | null;
          url: string | null;
          viewer_ids: string[];
          visibility: string;
          claimed_by: string | null;
          is_claimed: boolean | null;
        };
        ComputedFields: "claimed_by" | "is_claimed";
        Insert: {
          added_by?: string | null;
          category_id?: string | null;
          created_at?: string;
          id?: string;
          is_featured?: boolean;
          is_surprise?: boolean;
          name: string;
          owner_id?: string;
          photo_path?: string | null;
          price?: number | null;
          reason?: string | null;
          received_as?: string | null;
          received_at?: string | null;
          search_text?: never;
          url?: string | null;
          viewer_ids?: string[];
          visibility?: string;
        };
        Update: {
          added_by?: string | null;
          category_id?: string | null;
          created_at?: string;
          id?: string;
          is_featured?: boolean;
          is_surprise?: boolean;
          name?: string;
          owner_id?: string;
          photo_path?: string | null;
          price?: number | null;
          reason?: string | null;
          received_as?: string | null;
          received_at?: string | null;
          search_text?: never;
          url?: string | null;
          viewer_ids?: string[];
          visibility?: string;
        };
        Relationships: [
          {
            foreignKeyName: "gifts_added_by_fkey";
            columns: ["added_by"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "gifts_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "gifts_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      invitations: {
        Row: {
          code_hash: string;
          created_at: string;
          created_by: string;
          expires_at: string;
          used_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          code_hash: string;
          created_at?: string;
          created_by: string;
          expires_at?: string;
          used_at?: string | null;
        };
        Update: {
          code_hash?: string;
          created_at?: string;
          created_by?: string;
          expires_at?: string;
          used_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "invitations_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      likes: {
        Row: {
          created_at: string;
          icon: string | null;
          id: string;
          label: string;
          owner_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          icon?: string | null;
          id?: string;
          label: string;
          owner_id?: string;
        };
        Update: {
          created_at?: string;
          icon?: string | null;
          id?: string;
          label?: string;
          owner_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "likes_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "people";
            referencedColumns: ["id"];
          },
        ];
      };
      people: {
        Row: {
          about: string | null;
          avatar_path: string | null;
          birthday: string | null;
          color: string | null;
          created_at: string;
          id: string;
          name: string;
          pattern: string | null;
          size_pants: string | null;
          size_ring: string | null;
          size_shoes: string | null;
          size_top: string | null;
        };
        ComputedFields: never;
        Insert: {
          about?: string | null;
          avatar_path?: string | null;
          birthday?: string | null;
          color?: string | null;
          created_at?: string;
          id: string;
          name?: string;
          pattern?: string | null;
          size_pants?: string | null;
          size_ring?: string | null;
          size_shoes?: string | null;
          size_top?: string | null;
        };
        Update: {
          about?: string | null;
          avatar_path?: string | null;
          birthday?: string | null;
          color?: string | null;
          created_at?: string;
          id?: string;
          name?: string;
          pattern?: string | null;
          size_pants?: string | null;
          size_ring?: string | null;
          size_shoes?: string | null;
          size_top?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      activity: {
        Row: {
          actor_id: string | null;
          category_id: string | null;
          claimed_by: string | null;
          created_at: string | null;
          has_price: boolean | null;
          icon: string | null;
          id: string | null;
          is_claimed: boolean | null;
          is_surprise: boolean | null;
          kind: string | null;
          owner_id: string | null;
          photo_path: string | null;
          price: number | null;
          reason: string | null;
          received_as: string | null;
          title: string | null;
          url: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      accept_invitation: { Args: { code: string }; Returns: string };
      add_friendship: {
        Args: { one: string; other: string };
        Returns: undefined;
      };
      claimed_by: {
        Args: {
          gift: Omit<
            Database["public"]["Tables"]["gifts"]["Row"],
            Database["public"]["Tables"]["gifts"]["ComputedFields"]
          >;
        };
        Returns: string;
      };
      common_friends: { Args: { person: string }; Returns: string[] };
      create_invitation: { Args: Record<PropertyKey, never>; Returns: string };
      feature_gift: {
        Args: { featured: boolean; gift: string };
        Returns: {
          id: string;
        }[];
      };
      find_invitation: {
        Args: { code: string };
        Returns: {
          inviter_id: string;
          inviter_name: string;
        }[];
      };
      hash_invitation: { Args: { code: string }; Returns: string };
      is_claimed: {
        Args: {
          gift: Omit<
            Database["public"]["Tables"]["gifts"]["Row"],
            Database["public"]["Tables"]["gifts"]["ComputedFields"]
          >;
        };
        Returns: boolean;
      };
      is_icon: { Args: { icon: string }; Returns: boolean };
      is_image_path: { Args: { path: string }; Returns: boolean };
      is_image_used: { Args: { path: string }; Returns: boolean };
      is_image_visible: { Args: { path: string }; Returns: boolean };
      leave_event: {
        Args: { event: string };
        Returns: {
          id: string;
        }[];
      };
      normalize_text: { Args: { value: string }; Returns: string };
      ping: { Args: Record<PropertyKey, never>; Returns: number };
      receive_gift: {
        Args: { gift: string; received: string };
        Returns: {
          id: string;
        }[];
      };
      remove_friend: {
        Args: { friend: string };
        Returns: {
          id: string;
        }[];
      };
      summarize_gifts: {
        Args: { owner: string };
        Returns: {
          category_ids: string[];
          received_category_ids: string[];
          received_total: number;
          total: number;
        }[];
      };
      use_invitation: { Args: { code: string }; Returns: string };
      visible_people: { Args: Record<PropertyKey, never>; Returns: string[] };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
