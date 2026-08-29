"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ArrowLeft, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function CreateBlog() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [readingTime, setReadingTime] = useState("");
  const [published, setPublished] = useState(false);
  
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      let cover_image = "";

      if (coverFile) {
        const fileExt = coverFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError, data } = await supabase.storage
          .from("blog-images")
          .upload(filePath, coverFile);

        if (uploadError) {
          throw uploadError;
        }

        const { data: { publicUrl } } = supabase.storage
          .from("blog-images")
          .getPublicUrl(filePath);
          
        cover_image = publicUrl;
      }

      const tagsArray = tags.split(",").map(t => t.trim()).filter(Boolean);

      const { error: insertError } = await supabase
        .from("blogs")
        .insert({
          title,
          slug,
          excerpt,
          content,
          cover_image,
          tags: tagsArray,
          reading_time: readingTime,
          published
        });

      if (insertError) throw insertError;

      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin">
          <Button variant="ghost" size="icon"><ArrowLeft className="w-5 h-5" /></Button>
        </Link>
        <h1 className="text-3xl font-bold">Create New Blog</h1>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-2xl border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input id="title" required value={title} onChange={handleTitleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug *</Label>
            <Input id="slug" required value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt / Short Description *</Label>
          <Textarea id="excerpt" required rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input id="tags" placeholder="React, Node.js, AI" value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="readingTime">Reading Time</Label>
            <Input id="readingTime" placeholder="5 min read" value={readingTime} onChange={(e) => setReadingTime(e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Cover Image</Label>
          <div className="flex items-center gap-4">
            <Input 
              type="file" 
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
              className="cursor-pointer"
            />
            {coverFile && <span className="text-sm text-muted-foreground whitespace-nowrap"><ImageIcon className="w-4 h-4 inline mr-1" /> Selected</span>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Content (Markdown) *</Label>
          <Textarea 
            id="content" 
            required 
            rows={15} 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="## Heading&#10;&#10;Write your article here..."
            className="font-mono text-sm"
          />
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button 
            type="button" 
            variant={published ? "outline" : "default"} 
            onClick={() => { setPublished(false); handleSubmit(new Event('submit') as unknown as React.FormEvent); }}
            disabled={isLoading}
          >
            Save as Draft
          </Button>
          <Button 
            type="button" 
            variant={published ? "default" : "outline"} 
            className={!published ? "border-primary text-primary" : ""}
            onClick={() => { setPublished(true); handleSubmit(new Event('submit') as unknown as React.FormEvent); }}
            disabled={isLoading}
          >
            {isLoading && published ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Publish Post
          </Button>
        </div>
      </form>
    </div>
  );
}
