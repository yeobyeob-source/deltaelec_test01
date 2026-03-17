export interface Post {
  id: number;
  title: string;
  content: string;
  image_url: string;
  category: string;
  created_at: string;
}

export interface MenuItem {
  id: number;
  label: string;
  link: string;
  order_index: number;
  type: 'link' | 'about' | 'services' | 'stats' | 'posts' | 'contact';
  content?: string; // JSON string for complex content
  parent_id?: number;
}

export interface SiteSettings {
  site_name: string;
  primary_color: string;
  font_family: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  logo_url: string;
  footer_copyright?: string;
  footer_blog_url?: string;
  footer_insta_url?: string;
  footer_youtube_url?: string;
}
