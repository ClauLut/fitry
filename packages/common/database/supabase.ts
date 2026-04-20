export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[]

export interface Database {
  public: {
    Tables: {
      ACTION_REGISTER: {
        Row: {
          created_at: string | null
          id: number
          referrer: string
          username: string | null
        }
        Insert: {
          created_at?: string | null
          id?: number
          referrer: string
          username?: string | null
        }
        Update: {
          created_at?: string | null
          id?: number
          referrer?: string
          username?: string | null
        }
      }
      ACTION_TO_SIGN_UP: {
        Row: {
          created_at: string | null
          id: number
          screen: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          screen: string
        }
        Update: {
          created_at?: string | null
          id?: number
          screen?: string
        }
      }
      channel: {
        Row: {
          channel_id: number
          lastMessage_id: number | null
          users: string[] | null
        }
        Insert: {
          channel_id?: number
          lastMessage_id?: number | null
          users?: string[] | null
        }
        Update: {
          channel_id?: number
          lastMessage_id?: number | null
          users?: string[] | null
        }
      }
      exercise: {
        Row: {
          created_at: string | null
          creator_id: string | null
          exercise_id: number
          exercise_name: string
          picture_url: string | null
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          exercise_id?: number
          exercise_name: string
          picture_url?: string | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          exercise_id?: number
          exercise_name?: string
          picture_url?: string | null
        }
      }
      exercise_muscle_group: {
        Row: {
          created_at: string | null
          exercise_id: number | null
          id: number
          muscle_group_id: number | null
        }
        Insert: {
          created_at?: string | null
          exercise_id?: number | null
          id?: number
          muscle_group_id?: number | null
        }
        Update: {
          created_at?: string | null
          exercise_id?: number | null
          id?: number
          muscle_group_id?: number | null
        }
      }
      friend_request: {
        Row: {
          created_at: string
          friend_requestid: number
          notification_id: number
          received_user_id: string
          requested_user_id: string
          status_id: number | null
        }
        Insert: {
          created_at: string
          friend_requestid?: number
          notification_id: number
          received_user_id: string
          requested_user_id: string
          status_id?: number | null
        }
        Update: {
          created_at?: string
          friend_requestid?: number
          notification_id?: number
          received_user_id?: string
          requested_user_id?: string
          status_id?: number | null
        }
      }
      gymgroup: {
        Row: {
          accepted: boolean
          city: string | null
          country: string | null
          creator_uid: string
          gym_company_name: string | null
          id: number
          info: string | null
          name: string | null
          picture_url: string | null
          postcode: string | null
          street: string | null
          website_link: string | null
        }
        Insert: {
          accepted?: boolean
          city?: string | null
          country?: string | null
          creator_uid: string
          gym_company_name?: string | null
          id?: number
          info?: string | null
          name?: string | null
          picture_url?: string | null
          postcode?: string | null
          street?: string | null
          website_link?: string | null
        }
        Update: {
          accepted?: boolean
          city?: string | null
          country?: string | null
          creator_uid?: string
          gym_company_name?: string | null
          id?: number
          info?: string | null
          name?: string | null
          picture_url?: string | null
          postcode?: string | null
          street?: string | null
          website_link?: string | null
        }
      }
      gymgroup_request: {
        Row: {
          created_at: string | null
          gymgroup_id: number | null
          gymgroup_request_id: number
          notification_id: number
          status_id: number | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          gymgroup_id?: number | null
          gymgroup_request_id?: number
          notification_id: number
          status_id?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          gymgroup_id?: number | null
          gymgroup_request_id?: number
          notification_id?: number
          status_id?: number | null
          user_id?: string | null
        }
      }
      like: {
        Row: {
          notification_id: number
          posting_id: number
        }
        Insert: {
          notification_id: number
          posting_id?: number
        }
        Update: {
          notification_id?: number
          posting_id?: number
        }
      }
      log: {
        Row: {
          amount: number | null
          created_at: string | null
          is_skipped: boolean | null
          log_id: number
          set_id: number
          total_reps: number | null
          workout_tracking_id: number
        }
        Insert: {
          amount?: number | null
          created_at?: string | null
          is_skipped?: boolean | null
          log_id?: number
          set_id: number
          total_reps?: number | null
          workout_tracking_id: number
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          is_skipped?: boolean | null
          log_id?: number
          set_id?: number
          total_reps?: number | null
          workout_tracking_id?: number
        }
      }
      message: {
        Row: {
          channel_id: number
          content: string
          created_at: string | null
          from_user: string
          id: number
          to_user: string
        }
        Insert: {
          channel_id: number
          content: string
          created_at?: string | null
          from_user: string
          id?: number
          to_user: string
        }
        Update: {
          channel_id?: number
          content?: string
          created_at?: string | null
          from_user?: string
          id?: number
          to_user?: string
        }
      }
      muscle_group: {
        Row: {
          created_at: string | null
          muscle_group_id: number
          muscle_group_name: string
        }
        Insert: {
          created_at?: string | null
          muscle_group_id?: number
          muscle_group_name: string
        }
        Update: {
          created_at?: string | null
          muscle_group_id?: number
          muscle_group_name?: string
        }
      }
      notification: {
        Row: {
          created_at: string
          notification_id: number
          notification_type_id: number | null
          receiver_user_id: string | null
          sender_user_id: string | null
        }
        Insert: {
          created_at?: string
          notification_id?: number
          notification_type_id?: number | null
          receiver_user_id?: string | null
          sender_user_id?: string | null
        }
        Update: {
          created_at?: string
          notification_id?: number
          notification_type_id?: number | null
          receiver_user_id?: string | null
          sender_user_id?: string | null
        }
      }
      notification_type: {
        Row: {
          notification_name: string
          notification_type_id: number
        }
        Insert: {
          notification_name: string
          notification_type_id?: number
        }
        Update: {
          notification_name?: string
          notification_type_id?: number
        }
      }
      posting: {
        Row: {
          created_at: string | null
          creator_id: string | null
          image1_url: string | null
          image2_url: string | null
          posting_id: number
          posting_type_id: number
          text_content: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          image1_url?: string | null
          image2_url?: string | null
          posting_id?: number
          posting_type_id: number
          text_content?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          image1_url?: string | null
          image2_url?: string | null
          posting_id?: number
          posting_type_id?: number
          text_content?: string | null
          title?: string
        }
      }
      posting_receiver: {
        Row: {
          hide_in_gymgroup: boolean | null
          id: number
          posting_id: number
          receiver_fitfriend_id: string | null
          receiver_gymgroup_id: number | null
        }
        Insert: {
          hide_in_gymgroup?: boolean | null
          id?: number
          posting_id: number
          receiver_fitfriend_id?: string | null
          receiver_gymgroup_id?: number | null
        }
        Update: {
          hide_in_gymgroup?: boolean | null
          id?: number
          posting_id?: number
          receiver_fitfriend_id?: string | null
          receiver_gymgroup_id?: number | null
        }
      }
      posting_type: {
        Row: {
          created_at: string | null
          posting_type_id: number
          posting_type_name: string
        }
        Insert: {
          created_at?: string | null
          posting_type_id?: number
          posting_type_name: string
        }
        Update: {
          created_at?: string | null
          posting_type_id?: number
          posting_type_name?: string
        }
      }
      request_status: {
        Row: {
          id: number
          request_status: string
        }
        Insert: {
          id?: number
          request_status: string
        }
        Update: {
          id?: number
          request_status?: string
        }
      }
      set: {
        Row: {
          amount: number
          created_at: string | null
          is_alternative: boolean
          max: number
          min: number
          order_number: number
          set_id: number
          weight: string
          workout_exercise_id: number
        }
        Insert: {
          amount: number
          created_at?: string | null
          is_alternative?: boolean
          max: number
          min: number
          order_number: number
          set_id?: number
          weight: string
          workout_exercise_id: number
        }
        Update: {
          amount?: number
          created_at?: string | null
          is_alternative?: boolean
          max?: number
          min?: number
          order_number?: number
          set_id?: number
          weight?: string
          workout_exercise_id?: number
        }
      }
      shared_plan: {
        Row: {
          id: number
          message: string | null
          notification_id: number
          status_id: number | null
          training_id: number | null
        }
        Insert: {
          id?: number
          message?: string | null
          notification_id: number
          status_id?: number | null
          training_id?: number | null
        }
        Update: {
          id?: number
          message?: string | null
          notification_id?: number
          status_id?: number | null
          training_id?: number | null
        }
      }
      tag: {
        Row: {
          creator_id: string | null
          tag_id: number
          tag_name: string
        }
        Insert: {
          creator_id?: string | null
          tag_id?: number
          tag_name: string
        }
        Update: {
          creator_id?: string | null
          tag_id?: number
          tag_name?: string
        }
      }
      tag_user: {
        Row: {
          id: number
          tag_id: number
          user_id: string
        }
        Insert: {
          id?: number
          tag_id: number
          user_id: string
        }
        Update: {
          id?: number
          tag_id?: number
          user_id?: string
        }
      }
      training: {
        Row: {
          created_at: string | null
          creator_id: string
          training_id: number
          training_name: string
          training_type_id: number | null
        }
        Insert: {
          created_at?: string | null
          creator_id: string
          training_id?: number
          training_name: string
          training_type_id?: number | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string
          training_id?: number
          training_name?: string
          training_type_id?: number | null
        }
      }
      training_type: {
        Row: {
          created_at: string | null
          training_type_id: number
          training_type_name: string
        }
        Insert: {
          created_at?: string | null
          training_type_id?: number
          training_type_name: string
        }
        Update: {
          created_at?: string | null
          training_type_id?: number
          training_type_name?: string
        }
      }
      training_user: {
        Row: {
          created_at: string | null
          id: number
          training_id: number | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: number
          training_id?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: number
          training_id?: number | null
          user_id?: string | null
        }
      }
      user: {
        Row: {
          birth_date: string | null
          city: string | null
          country: string | null
          created_at: string | null
          email: string
          firstname: string
          gender: string | null
          is_active: boolean | null
          is_authenticated: boolean | null
          language: string | null
          lastname: string
          picture_url: string | null
          postcode: string | null
          role: string | null
          street: string | null
          user_uid: string
          username: string
        }
        Insert: {
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          email: string
          firstname: string
          gender?: string | null
          is_active?: boolean | null
          is_authenticated?: boolean | null
          language?: string | null
          lastname: string
          picture_url?: string | null
          postcode?: string | null
          role?: string | null
          street?: string | null
          user_uid: string
          username: string
        }
        Update: {
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          email?: string
          firstname?: string
          gender?: string | null
          is_active?: boolean | null
          is_authenticated?: boolean | null
          language?: string | null
          lastname?: string
          picture_url?: string | null
          postcode?: string | null
          role?: string | null
          street?: string | null
          user_uid?: string
          username?: string
        }
      }
      user_setting: {
        Row: {
          created_at: string | null
          id: number
          show_active_status: boolean | null
          show_birth_data: boolean | null
          show_city: boolean | null
          show_country: boolean | null
          show_gender: boolean | null
          user_uid: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          show_active_status?: boolean | null
          show_birth_data?: boolean | null
          show_city?: boolean | null
          show_country?: boolean | null
          show_gender?: boolean | null
          user_uid: string
        }
        Update: {
          created_at?: string | null
          id?: number
          show_active_status?: boolean | null
          show_birth_data?: boolean | null
          show_city?: boolean | null
          show_country?: boolean | null
          show_gender?: boolean | null
          user_uid?: string
        }
      }
      workout: {
        Row: {
          created_at: string | null
          is_restday: boolean | null
          training_id: number
          workout_color: string
          workout_id: number
          workout_index: number
          workout_name: string
          workout_notes: string | null
        }
        Insert: {
          created_at?: string | null
          is_restday?: boolean | null
          training_id: number
          workout_color: string
          workout_id?: number
          workout_index: number
          workout_name: string
          workout_notes?: string | null
        }
        Update: {
          created_at?: string | null
          is_restday?: boolean | null
          training_id?: number
          workout_color?: string
          workout_id?: number
          workout_index?: number
          workout_name?: string
          workout_notes?: string | null
        }
      }
      workout_exercise: {
        Row: {
          alternative_exercise_id: number | null
          created_at: string | null
          exercise_id: number
          notes: string | null
          order_number: number
          workout_exercise_id: number
          workout_id: number
        }
        Insert: {
          alternative_exercise_id?: number | null
          created_at?: string | null
          exercise_id: number
          notes?: string | null
          order_number: number
          workout_exercise_id?: number
          workout_id: number
        }
        Update: {
          alternative_exercise_id?: number | null
          created_at?: string | null
          exercise_id?: number
          notes?: string | null
          order_number?: number
          workout_exercise_id?: number
          workout_id?: number
        }
      }
      workout_tracking: {
        Row: {
          end_time: string | null
          start_time: string
          user_uid: string | null
          workout_id: number
          workout_tracking_id: number
        }
        Insert: {
          end_time?: string | null
          start_time: string
          user_uid?: string | null
          workout_id: number
          workout_tracking_id?: number
        }
        Update: {
          end_time?: string | null
          start_time?: string
          user_uid?: string | null
          workout_id?: number
          workout_tracking_id?: number
        }
      }
    }
    Views: {
      active_user_view: {
        Row: {
          end_time: string | null
          picture_url: string | null
          user_id: string | null
          username: string | null
          workout_id: number | null
        }
      }
      aggregated_posting_receiver_postings: {
        Row: {
          created_at: string[] | null
          creator_id: string[] | null
          hide_in_gymgroup: boolean[] | null
          image1_url: string[] | null
          image2_url: string[] | null
          posting_id: number | null
          posting_type_id: number[] | null
          receiver_fitfriend_ids: string[] | null
          receiver_gymgroup_ids: number[] | null
          text_content: string[] | null
          title: string[] | null
        }
      }
      alternative_sets_of_exercise: {
        Row: {
          amount: number | null
          exercise_id: number | null
          exercise_name: string | null
          is_alternative: boolean | null
          max: number | null
          min: number | null
          order_number: number | null
          weight: string | null
          workout_exercise_id: number | null
        }
      }
      chat_latest_messages: {
        Row: {
          channel_id: number | null
          content: string | null
          created_at: string | null
          firstname: string | null
          from_user: string | null
          lastname: string | null
          picture_url: string | null
          to_user: string | null
        }
      }
      exercise_options: {
        Row: {
          created_at: string | null
          creator_id: string | null
          exercise_id: number | null
          exercise_name: string | null
          picture_url: string | null
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          exercise_id?: number | null
          exercise_name?: string | null
          picture_url?: string | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          exercise_id?: number | null
          exercise_name?: string | null
          picture_url?: string | null
        }
      }
      exercises_of_workout: {
        Row: {
          alternative_exercise_id: number | null
          creator_id: string | null
          exercise_id: number | null
          exercise_name: string | null
          notes: string | null
          order_number: number | null
          workout_exercise_id: number | null
          workout_id: number | null
        }
      }
      log_workout_tracking: {
        Row: {
          amount: number | null
          end_time: string | null
          is_alternative: boolean | null
          is_skipped: boolean | null
          log_id: number | null
          order_number: number | null
          set_id: number | null
          start_time: string | null
          total_reps: number | null
          workout_id: number | null
          workout_tracking_id: number | null
        }
      }
      muscle_groups_workout: {
        Row: {
          muscle_group_id: number | null
          muscle_group_name: string | null
          workout_id: number | null
        }
      }
      notification_status_friend_request: {
        Row: {
          created_at: string | null
          notification_id: number | null
          notification_type_id: number | null
          receiver_user_id: string | null
          request_status: string | null
          sender_user_id: string | null
        }
      }
      posting_receiver_posting: {
        Row: {
          created_at: string | null
          creator_id: string | null
          hide_in_gymgroup: boolean | null
          image1_url: string | null
          image2_url: string | null
          posting_id: number | null
          posting_receiver_id: number | null
          posting_type_id: number | null
          receiver_fitfriend_id: string | null
          receiver_gymgroup_id: number | null
          text_content: string | null
          title: string | null
        }
      }
      progress_exercise_logs: {
        Row: {
          amount: number | null
          exercise_id: number | null
          exercise_name: string | null
          log_id: number | null
          start_time: string | null
          workout_exercise_id: number | null
          workout_tracking_id: number | null
        }
      }
      sets_of_exercise: {
        Row: {
          amount: number | null
          is_alternative: boolean | null
          max: number | null
          min: number | null
          order_number: number | null
          set_id: number | null
          weight: string | null
          workout_exercise_id: number | null
          workout_id: number | null
        }
      }
      tag_name_user: {
        Row: {
          tag_id: number | null
          tag_name: string | null
          user_id: string | null
        }
      }
      tag_options: {
        Row: {
          tag_id: number | null
          tag_name: string | null
        }
        Insert: {
          tag_id?: number | null
          tag_name?: string | null
        }
        Update: {
          tag_id?: number | null
          tag_name?: string | null
        }
      }
      training_user_view: {
        Row: {
          creator_id: string | null
          training_id: number | null
          training_name: string | null
          training_type_id: number | null
          training_type_name: string | null
          user_id: string | null
        }
      }
      user_gymgroup: {
        Row: {
          accepted: boolean | null
          id: number | null
          is_authenticated: boolean | null
          name: string | null
          picture_url: string | null
          user_uid: string | null
          username: string | null
        }
      }
      workout_exercise_alternative_exercise: {
        Row: {
          alternative_exercise_id: number | null
          exercise_name: string | null
          workout_exercise_id: number | null
        }
      }
      workout_tracking_training: {
        Row: {
          end_time: string | null
          start_time: string | null
          training_id: number | null
          workout_id: number | null
          workout_tracking_id: number | null
        }
      }
    }
    Functions: {
      delete_user: {
        Args: Record<PropertyKey, never>
        Returns: undefined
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

