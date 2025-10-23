// import React, { useState, useRef } from 'react';
// import fashionBg from '@/assets/virtual-tryout.jpg';
// import { motion } from 'framer-motion';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';
// import { 
//   Search, 
//   Upload, 
//   X, 
//   Edit3, 
//   ThumbsUp, 
//   Heart, 
//   Smile,
//   ChevronDown,
//   Calendar,
//   User,
//   Tag,
//   Eye,
//   Plus,
//   MessageSquare
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Badge } from '@/components/ui/badge';

// interface BlogPost {
//   id: string;
//   title: string;
//   content: string;
//   coverImage: string;
//   tags: string[];
//   bloggerName: string;
//   bloggerRole: string;
//   publishDate: string;
//   excerpt: string;
//   comments: number;
//   reactions: number;
//   isFeatured?: boolean;
// }

// const BlogPage: React.FC = () => {
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const profileMenuRef = useRef<HTMLDivElement>(null);

//   // Close dropdown when clicking outside
//   React.useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
//         setProfileMenuOpen(false);
//       }
//     }
//     if (profileMenuOpen) {
//       document.addEventListener('mousedown', handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [profileMenuOpen]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [newPost, setNewPost] = useState({
//     title: '',
//     content: '',
//     coverImage: '',
//     tags: [],
//     bloggerName: 'Sarah Chen',
//     bloggerRole: 'Editor'
//   });
//   const [newTag, setNewTag] = useState('');
//   const [newComment, setNewComment] = useState('');
//   const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // Sample blog posts data
//   const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
//     {
//       id: '1',
//       title: 'The Future of AI in Content Creation',
//       content: 'Explore how artificial intelligence is transforming the landscape of digital content, from automated writing to intelligent design tools.',
//       coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
//       tags: ['AI', 'Content Creation', 'Technology'],
//       bloggerName: 'Alex Johnson',
//       bloggerRole: 'Tech Writer',
//       publishDate: '2024-04-20',
//       excerpt: 'Explore how artificial intelligence is transforming the landscape of digital content, from automated writing to intelligent design tools.',
//       comments: 78,
//       reactions: 154,
//       isFeatured: true
//     },
//     {
//       id: '2',
//       title: 'Mastering SEO for Bloggers in 2024',
//       content: 'Stay ahead of the curve with the latest SEO strategies designed specifically for modern bloggers and content marketers.',
//       coverImage: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=400&fit=crop',
//       tags: ['SEO', 'Marketing', 'Blogging'],
//       bloggerName: 'Maria Rodriguez',
//       bloggerRole: 'SEO Specialist',
//       publishDate: '2024-04-18',
//       excerpt: 'Stay ahead of the curve with the latest SEO strategies designed specifically for modern bloggers and content marketers.',
//       comments: 112,
//       reactions: 230,
//       isFeatured: true
//     },
//     {
//       id: '3',
//       title: 'Choosing the Right Hosting for Your Blog',
//       content: 'A comprehensive guide to selecting the perfect hosting solution for your blog, covering performance, security, and scalability.',
//       coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
//       tags: ['Hosting', 'Web Development', 'Infrastructure'],
//       bloggerName: 'Mark Davis',
//       bloggerRole: 'Developer',
//       publishDate: '2024-04-15',
//       excerpt: 'A comprehensive guide to selecting the perfect hosting solution for your blog.',
//       comments: 45,
//       reactions: 89
//     },
//     {
//       id: '4',
//       title: 'Interactive Elements to Boost Reader Engagement',
//       content: 'Discover how interactive elements can significantly improve user engagement and time spent on your blog.',
//       coverImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
//       tags: ['UX', 'Engagement', 'Design'],
//       bloggerName: 'Jessica Lee',
//       bloggerRole: 'UX Designer',
//       publishDate: '2024-04-12',
//       excerpt: 'Discover how interactive elements can significantly improve user engagement.',
//       comments: 67,
//       reactions: 134
//     },
//     {
//       id: '5',
//       title: 'The Art of Storytelling in Digital Media',
//       content: 'Learn the fundamentals of compelling storytelling in the digital age and how to apply them to your content strategy.',
//       coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop',
//       tags: ['Storytelling', 'Content Strategy', 'Writing'],
//       bloggerName: 'David Kim',
//       bloggerRole: 'Content Strategist',
//       publishDate: '2024-04-10',
//       excerpt: 'Learn the fundamentals of compelling storytelling in the digital age.',
//       comments: 92,
//       reactions: 178
//     }
//   ]);

//   const handleAddTag = () => {
//     if (newTag.trim() && !newPost.tags.includes(newTag.trim())) {
//       setNewPost({
//         ...newPost,
//         tags: [...newPost.tags, newTag.trim()]
//       });
//       setNewTag('');
//     }
//   };

//   const handleRemoveTag = (tagToRemove: string) => {
//     setNewPost({
//       ...newPost,
//       tags: newPost.tags.filter(tag => tag !== tagToRemove)
//     });
//   };

//   const handlePublishPost = () => {
//     const newBlogPost: BlogPost = {
//       id: Date.now().toString(),
//       title: newPost.title,
//       content: newPost.content,
//       coverImage: newPost.coverImage || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
//       tags: newPost.tags,
//       bloggerName: newPost.bloggerName,
//       bloggerRole: newPost.bloggerRole,
//       publishDate: new Date().toISOString().split('T')[0],
//       excerpt: newPost.content.substring(0, 150) + '...',
//       comments: 0,
//       reactions: 0
//     };
    
//     setBlogPosts([newBlogPost, ...blogPosts]);
//     alert('Blog post published successfully! (Note: Posts are subject to admin review before publishing.)');
//   };

//   const handleAddComment = () => {
//     if (newComment.trim()) {
//       console.log('New comment:', newComment);
//       setNewComment('');
//       alert('Comment added successfully!');
//     }
//   };

//   const featuredPosts = blogPosts.filter(post => post.isFeatured);
//   const recentPosts = blogPosts.filter(post => !post.isFeatured);

//   return (
//     <div className="min-h-screen relative" style={{ background: 'linear-gradient(135deg, #f8f6f3 0%, #f3e7d7 100%)' }}>
//       {/* Blurred Fashion Background - more fashion oriented, stronger blur */}
//       <img src={fashionBg} alt="Fashion" className="absolute inset-0 w-full h-full object-cover opacity-60 blur-[6px] pointer-events-none z-0" style={{top:0,left:0, filter:'blur(8px) brightness(0.95)'}} />
//       {/* Modern Navbar */}
//       <header className="flex items-center justify-between px-8 py-6 bg-white/70 backdrop-blur-xl sticky top-0 z-40 shadow-md border-b border-[#e7d7b6]">
//         <div className="flex items-center gap-3">
//           <span className="text-2xl font-extrabold tracking-tight text-[#cbb88a] drop-shadow-sm font-playfair">FashionForge</span>
//         </div>
//         <div className="relative flex items-center gap-4" ref={profileMenuRef}>
//           <button
//             className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#e7d7b6] to-[#cbb88a] shadow hover:from-[#cbb88a] hover:to-[#e7d7b6] transition-all border border-[#e7d7b6]"
//             aria-label="Profile"
//             onClick={() => setProfileMenuOpen((open) => !open)}
//           >
//             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#cbb88a] to-[#e7d7b6] flex items-center justify-center">
//               <User className="w-5 h-5 text-white" />
//             </div>
//             <span className="font-semibold text-[#4d3c2b]">Sarah</span>
//             <ChevronDown className={`w-4 h-4 text-[#bfa76a] transition-transform duration-300 ${profileMenuOpen ? 'rotate-180' : ''}`} />
//           </button>
//           {profileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 10 }}
//               className="absolute right-0 top-full mt-3 w-48 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-[#e7d7b6] overflow-hidden z-50"
//             >
//               <div className="p-4 border-b border-[#e7d7b6]/40">
//                 <p className="text-sm font-semibold text-[#4d3c2b]">Sarah Chen</p>
//                 <p className="text-xs text-[#bfa76a]">Fashion Editor</p>
//               </div>
//               <button
//                 className="w-full text-left px-4 py-3 hover:bg-[#f8f6f3] text-[#4d3c2b] font-medium"
//                 onClick={() => { setProfileMenuOpen(false); alert('Profile page coming soon!'); }}
//               >
//                 Profile
//               </button>
//               <button
//                 className="w-full text-left px-4 py-3 hover:bg-[#f8f6f3] text-[#bfa76a] font-medium border-t border-[#e7d7b6]"
//                 onClick={() => { window.location.href = '/login'; }}
//               >
//                 Logout
//               </button>
//             </motion.div>
//           )}
//         </div>
//       </header>

//   <div className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
//         {/* Create New Blog Post Section */}
//         <motion.section
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.1 }}
//           className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8"
//         >
//           <h2 className="text-2xl font-bold text-earth-brown mb-6">Create New Blog Post</h2>
          
//           <div className="space-y-6">
//             {/* Title */}
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
//               <Input
//                 value={newPost.title}
//                 onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
//                 className="w-full bg-gray-50/50 border-gray-200 rounded-xl"
//                 placeholder="Enter blog post title..."
//               />
//             </div>

//             {/* Cover Image */}
//             <div>
//               <label className="block text-sm font-semibold text-earth-brown mb-2">Cover Image</label>
//               <div
//                 className="w-full h-48 bg-gradient-to-br from-warm-beige via-sage/30 to-luxury-gold rounded-xl flex items-center justify-center cursor-pointer relative"
//                 onClick={() => fileInputRef.current?.click()}
//               >
//                 {newPost.coverImage ? (
//                   <img src={newPost.coverImage} alt="Cover" className="w-full h-full object-cover rounded-xl" />
//                 ) : (
//                   <div className="text-center">
//                     <Upload className="mx-auto mb-2 text-earth-brown" size={32} />
//                     <p className="text-earth-brown">Click to upload or drag & drop</p>
//                   </div>
//                 )}
//                 <input
//                   type="file"
//                   accept="image/*"
//                   ref={fileInputRef}
//                   style={{ display: 'none' }}
//                   onChange={e => {
//                     const file = e.target.files?.[0];
//                     if (file) {
//                       const reader = new FileReader();
//                       reader.onload = (ev) => {
//                         setNewPost(prev => ({ ...prev, coverImage: ev.target?.result as string }));
//                       };
//                       reader.readAsDataURL(file);
//                     }
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Content */}
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
//               <div className="bg-white rounded-xl" style={{ border: 'none' }}>
//                 <ReactQuill
//   value={newPost.content}
//   onChange={(content) => setNewPost({ ...newPost, content })}
//   theme="snow"
//   className="h-48 no-border-quill"
//   modules={{
//     toolbar: [
//       ['bold', 'italic', 'underline'],
//       ['link'],
//       [{ 'list': 'ordered'}, { 'list': 'bullet' }],
//       ['code-block']
//     ]
//   }}
// />

//               </div>
//             </div>

//             {/* Tags - improved heading and separation, no border, no bottom border */}
//             <div className="pt-2 pb-4">
//               <div className="flex items-center justify-between mb-2">
//                 <label className="block text-base font-bold text-[#BFA76A] tracking-wide">Tags</label>
//                 <span className="text-xs text-[#8C7B5A]">Add relevant keywords</span>
//               </div>
//               <div className="flex items-center space-x-2 mb-4">
//                 <Input
//                   value={newTag}
//                   onChange={(e) => setNewTag(e.target.value)}
//                   placeholder="Add a tag..."
//                   className="flex-1 bg-[#F5ECD6] border-[#E5DCC3] rounded-xl text-[#8C7B5A]"
//                   onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
//                 />
//                 <Button onClick={handleAddTag} size="sm" className="bg-[#BFA76A] hover:bg-[#A68B5B] text-white">
//                   <Plus size={16} />
//                 </Button>
//                 <Select>
//                   <SelectTrigger className="w-32 bg-[#F5ECD6] border-[#E5DCC3] rounded-xl text-[#8C7B5A]">
//                     <SelectValue placeholder="Category" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="tech">Technology</SelectItem>
//                     <SelectItem value="design">Design</SelectItem>
//                     <SelectItem value="business">Business</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="flex flex-wrap gap-2 mt-2">
//                 {newPost.tags.map((tag, index) => (
//                   <Badge key={index} variant="secondary" className="flex items-center space-x-1 bg-[#E5DCC3] text-[#8C7B5A] shadow-none border-none">
//                     <span>{tag}</span>
//                     <X 
//                       size={14} 
//                       className="cursor-pointer hover:text-red-500" 
//                       onClick={() => handleRemoveTag(tag)}
//                     />
//                   </Badge>
//                 ))}
//               </div>
//             </div>

//             {/* Blogger Information */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Blogger Name</label>
//                 <Input
//                   value={newPost.bloggerName}
//                   onChange={(e) => setNewPost({ ...newPost, bloggerName: e.target.value })}
//                   className="w-full bg-gray-50/50 border-gray-200 rounded-xl"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Blogger Role</label>
//                 <Select value={newPost.bloggerRole} onValueChange={(value) => setNewPost({ ...newPost, bloggerRole: value })}>
//                   <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 rounded-xl">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Editor">Editor</SelectItem>
//                     <SelectItem value="Writer">Writer</SelectItem>
//                     <SelectItem value="Contributor">Contributor</SelectItem>
//                     <SelectItem value="Guest">Guest Author</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             {/* Publish Button */}
//             <div className="flex items-center justify-between pt-4">
//               <Button
//                 onClick={handlePublishPost}
//                 className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 Publish Post
//               </Button>
//               <p className="text-sm text-gray-500">Note: Posts are subject to admin review before publishing.</p>
//             </div>
//           </div>
//         </motion.section>

//         {/* Engagement Overview Section */}
//         <motion.section
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8"
//         >
//           <h2 className="text-2xl font-bold text-earth-brown mb-6">Engagement Overview</h2>
          
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Add Comment */}
//             <div className="lg:col-span-2">
//               <h3 className="text-lg font-semibold text-gray-700 mb-4">Add a Comment</h3>
//               <Textarea
//                 value={newComment}
//                 onChange={(e) => setNewComment(e.target.value)}
//                 placeholder="Write your comment here..."
//                 className="min-h-32 bg-gray-50/50 border-gray-200 rounded-xl resize-none"
//               />
//               <Button
//                 onClick={handleAddComment}
//                 className="mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl"
//               >
//                 Add Comment
//               </Button>
//             </div>

//             {/* Reactions */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-700 mb-4">Reactions</h3>
//               <div className="space-y-3">
//                 <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
//                   <ThumbsUp className="mr-2" size={16} />
//                   120
//                 </Button>
//                 <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
//                   <Heart className="mr-2" size={16} />
//                   85
//                 </Button>
//                 <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
//                   <Smile className="mr-2" size={16} />
//                   30
//                 </Button>
//               </div>
//             </div>
//           </div>

//           {/* Filter Posts */}
//           <div className="mt-8">
//             <h3 className="text-lg font-semibold text-gray-700 mb-4">Filter Posts</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <Select>
//                 <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
//                   <SelectValue placeholder="Filter by Tag" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Tags</SelectItem>
//                   <SelectItem value="design">Design</SelectItem>
//                   <SelectItem value="tech">Technology</SelectItem>
//                   <SelectItem value="business">Business</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select>
//                 <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
//                   <SelectValue placeholder="Filter by Blogger Role" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Roles</SelectItem>
//                   <SelectItem value="editor">Editor</SelectItem>
//                   <SelectItem value="writer">Writer</SelectItem>
//                   <SelectItem value="contributor">Contributor</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select>
//                 <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
//                   <SelectValue placeholder="Filter by Blogger Name" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Authors</SelectItem>
//                   <SelectItem value="sarah">Sarah Chen</SelectItem>
//                   <SelectItem value="alex">Alex Johnson</SelectItem>
//                   <SelectItem value="maria">Maria Rodriguez</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </motion.section>

//         {/* Featured Articles Section */}
//         <motion.section
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.3 }}
//         >
//           <h2 className="text-2xl font-bold text-earth-brown mb-6">Featured Articles</h2>
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {featuredPosts.map((post, index) => (
//               <motion.div
//                 key={post.id}
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ delay: 0.4 + index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden cursor-pointer"
//                 onClick={() => setSelectedBlog(post)}
//               >
//                 <div className="h-48 overflow-hidden">
//                   <img
//                     src={post.coverImage}
//                     alt={post.title}
//                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                   />
//                 </div>
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{post.title}</h3>
//                   <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
//                   <div className="flex items-center justify-between text-sm text-gray-500">
//                     <div className="flex items-center space-x-4">
//                       <span className="flex items-center">
//                         <MessageSquare className="mr-1" size={14} />
//                         {post.comments} Comments
//                       </span>
//                       <span className="flex items-center">
//                         <Heart className="mr-1" size={14} />
//                         {post.reactions} Reactions
//                       </span>
//                     </div>
//                     <Button size="sm" variant="outline" className="rounded-xl">
//                       <Edit3 size={14} className="mr-1" />
//                       Edit
//                     </Button>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>

//         {/* Recent Posts Section */}
//         <motion.section
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.4 }}
//         >
//           <h2 className="text-2xl font-bold text-earth-brown mb-6">Recent Posts</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {recentPosts.map((post, index) => (
//               <motion.div
//                 key={post.id}
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ delay: 0.5 + index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden cursor-pointer"
//                 onClick={() => setSelectedBlog(post)}
//               >
//                 <div className="h-40 overflow-hidden">
//                   <img
//                     src={post.coverImage}
//                     alt={post.title}
//                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                   />
//                 </div>
//                 <div className="p-4">
//                   <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
//                   <p className="text-sm text-gray-500 mb-3">
//                     By {post.bloggerName} on {new Date(post.publishDate).toLocaleDateString()}
//                   </p>
//                   <Button size="sm" variant="outline" className="w-full rounded-xl">
//                     <Edit3 size={14} className="mr-1" />
//                     Edit
//                   </Button>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>
//       </div>

//       {/* Blog Detail Modal */}
//       {selectedBlog && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//           onClick={() => setSelectedBlog(null)}
//         >
//           <motion.div
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.9, opacity: 0 }}
//             className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Hero Image */}
//             <div className="relative h-64 overflow-hidden">
//               <img
//                 src={selectedBlog.coverImage}
//                 alt={selectedBlog.title}
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//               <div className="absolute bottom-6 left-6 right-6">
//                 <h1 className="text-3xl font-bold text-white mb-2">{selectedBlog.title}</h1>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="p-8">
//               <div className="prose max-w-none mb-6">
//                 <div className="text-gray-700 leading-relaxed whitespace-pre-line">{selectedBlog.content.replace(/<[^>]+>/g, '')}</div>
//               </div>

//               {/* Tags */}
//               <div className="flex flex-wrap gap-2 mb-6">
//                 {selectedBlog.tags.map((tag, index) => (
//                   <Badge key={index} variant="secondary" className="rounded-full">
//                     {tag}
//                   </Badge>
//                 ))}
//               </div>

//               {/* Author Info */}
//               <div className="border-t pt-6">
//                 <p className="text-sm text-gray-500">
//                   Posted by {selectedBlog.bloggerName} ({selectedBlog.bloggerRole}) on {new Date(selectedBlog.publishDate).toLocaleDateString()}
//                 </p>
//               </div>

//               {/* Related Reads */}
//               <div className="mt-8">
//                 <h3 className="text-xl font-bold text-gray-800 mb-4">Related Reads</h3>
//                 <div className="space-y-3">
//                   {blogPosts.filter(post => post.id !== selectedBlog.id).slice(0, 3).map((post) => (
//                     <div key={post.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer">
//                       <img
//                         src={post.coverImage}
//                         alt={post.title}
//                         className="w-16 h-16 object-cover rounded-lg"
//                       />
//                       <div>
//                         <h4 className="font-semibold text-gray-800">{post.title}</h4>
//                         <p className="text-sm text-gray-500">{post.excerpt.substring(0, 80)}...</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Close Button */}
//             <Button
//               onClick={() => setSelectedBlog(null)}
//               className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 rounded-full"
//               size="sm"
//             >
//               <X size={16} />
//             </Button>
//           </motion.div>
//         </motion.div>
//       )}

//       {/* Footer */}
//       <footer className="w-full py-6 px-8 flex flex-col md:flex-row items-center justify-between bg-white/60 mt-8 border-t border-earth-brown/10">
//         <div className="flex gap-6 mb-4 md:mb-0">
//           <a href="#" className="text-earth-brown hover:underline">Resources</a>
//           <a href="#" className="text-earth-brown hover:underline">Legal</a>
//         </div>
//         <div className="text-earth-brown/70 text-sm mt-4 md:mt-0">&copy; {new Date().getFullYear()} FashionForge. All rights reserved.</div>
//       </footer>
//     </div>
//   );
// };

// export default BlogPage;






















import React, { useState, useRef, useEffect } from 'react';
import fashionBg from '@/assets/virtual-tryout.jpg';
import { motion } from 'framer-motion';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { 
  Search, 
  Upload, 
  X, 
  Edit3, 
  ThumbsUp, 
  Heart, 
  Smile,
  ChevronDown,
  Calendar,
  User,
  Tag,
  Eye,
  Plus,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import axios from 'axios';

interface BlogPost {
  _id: string;
  title: string;
  content: string;
  coverImage: string;
  tags: string[];
  bloggerName: string;
  bloggerRole: string;
  publishDate: string;
  excerpt: string;
  comments: number;
  reactions: number;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
  canEdit?: any;
}

const API_BASE = "http://localhost:3000/api/blogs";

const BlogPage: React.FC = () => {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuOpen]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    coverImage: '',
    tags: [],
    bloggerName: 'Sarah Chen',
    bloggerRole: 'Editor'
  });
  const [newTag, setNewTag] = useState('');
  const [newComment, setNewComment] = useState('');
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  // Blog posts data from backend
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  const handleAddTag = () => {
    if (newTag.trim() && !newPost.tags.includes(newTag.trim())) {
      setNewPost({
        ...newPost,
        tags: [...newPost.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setNewPost({
      ...newPost,
      tags: newPost.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const fetchBlogs = async () => {
    try {
      // const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGJhZGY0MzY0Yjc2NDNkZTE3MjQ3NmIiLCJlbWFpbCI6Imd1cmlhc291bWkyOUBnbWFpbC5jb20iLCJuYW1lIjoiU291bWkiLCJpYXQiOjE3NTc1MTcxNzEsImV4cCI6MTc1ODEyMTk3MX0.i2DeO_ttw0qwbfFgwDWHe8paWxaPWgj5YogjvMPBLZI"
      const token = localStorage.getItem('token') ;
      const res = await axios.get(`${API_BASE}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });
      setBlogPosts(res.data.data || []);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    }
  };

  // Fetch blog by ID
  const fetchBlogById = async (id: string) => {
    try {
      // const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGJhZGY0MzY0Yjc2NDNkZTE3MjQ3NmIiLCJlbWFpbCI6Imd1cmlhc291bWkyOUBnbWFpbC5jb20iLCJuYW1lIjoiU291bWkiLCJpYXQiOjE3NTc1MTcxNzEsImV4cCI6MTc1ODEyMTk3MX0.i2DeO_ttw0qwbfFgwDWHe8paWxaPWgj5YogjvMPBLZI"
      const token = localStorage.getItem('token') ;
      const res = await axios.get(`${API_BASE}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSelectedBlog(res.data.data);
    } catch (err) {
      console.error("Error fetching blog:", err);
    }
  };

  const handleBlogClick = async (postId: string) => {
  setLoading(true);
  try {
    await fetchBlogById(postId);
  } catch (error) {
    console.error("Error fetching blog details:", error);
  } finally {
    setLoading(false);
  }
};

  // Publish new blog
  const handlePublishPost = async () => {
    // const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGJhZGY0MzY0Yjc2NDNkZTE3MjQ3NmIiLCJlbWFpbCI6Imd1cmlhc291bWkyOUBnbWFpbC5jb20iLCJuYW1lIjoiU291bWkiLCJpYXQiOjE3NTc1MTcxNzEsImV4cCI6MTc1ODEyMTk3MX0.i2DeO_ttw0qwbfFgwDWHe8paWxaPWgj5YogjvMPBLZI";
    const token = localStorage.getItem('token') ;
    try {
      const payload = {
        title: newPost.title,
        content: newPost.content,
        coverImage: newPost.coverImage,
        tags: Array.isArray(newPost.tags)
          ? newPost.tags
          : (newPost.tags as string).split(",").map((t) => t.trim()),
        bloggerName: newPost.bloggerName,
        bloggerRole: newPost.bloggerRole
      };

      const res = await axios.post(`${API_BASE}`, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      alert("Blog published successfully!");
      setNewPost({ title: '', content: '', coverImage: '', tags: [], bloggerName: 'Sarah Chen', bloggerRole: 'Editor' });
      fetchBlogs(); // refresh blog list
    } catch (err) {
      console.error("Error publishing blog:", err);
      alert("Failed to publish blog");
    }
  };

  useEffect(() => {
    fetchBlogs(); // load blogs on mount
  }, []);

  const handleAddComment = () => {
    if (newComment.trim()) {
      console.log('New comment:', newComment);
      setNewComment('');
      alert('Comment added successfully!');
    }
  };

  const featuredPosts = blogPosts.filter(post => post.isFeatured);
  const recentPosts = blogPosts.filter(post => !post.isFeatured);

  return (
    <div className="min-h-screen relative" style={{ background: 'linear-gradient(135deg, #f8f6f3 0%, #f3e7d7 100%)' }}>
      {/* Blurred Fashion Background - more fashion oriented, stronger blur */}
      <img src={fashionBg} alt="Fashion" className="absolute inset-0 w-full h-full object-cover opacity-60 blur-[6px] pointer-events-none z-0" style={{top:0,left:0, filter:'blur(8px) brightness(0.95)'}} />
      {/* Modern Navbar */}
      <header className="flex items-center justify-between px-8 py-6 bg-white/70 backdrop-blur-xl sticky top-0 z-40 shadow-md border-b border-[#e7d7b6]">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-extrabold tracking-tight text-[#cbb88a] drop-shadow-sm font-playfair">FashionForge</span>
        </div>
        <div className="relative flex items-center gap-4" ref={profileMenuRef}>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#e7d7b6] to-[#cbb88a] shadow hover:from-[#cbb88a] hover:to-[#e7d7b6] transition-all border border-[#e7d7b6]"
            aria-label="Profile"
            onClick={() => setProfileMenuOpen((open) => !open)}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#cbb88a] to-[#e7d7b6] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-[#4d3c2b]">Sarah</span>
            <ChevronDown className={`w-4 h-4 text-[#bfa76a] transition-transform duration-300 ${profileMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          {profileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 top-full mt-3 w-48 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-[#e7d7b6] overflow-hidden z-50"
            >
              <div className="p-4 border-b border-[#e7d7b6]/40">
                <p className="text-sm font-semibold text-[#4d3c2b]">Sarah Chen</p>
                <p className="text-xs text-[#bfa76a]">Fashion Editor</p>
              </div>
              <button
                className="w-full text-left px-4 py-3 hover:bg-[#f8f6f3] text-[#4d3c2b] font-medium"
                onClick={() => { setProfileMenuOpen(false); alert('Profile page coming soon!'); }}
              >
                Profile
              </button>
              <button
                className="w-full text-left px-4 py-3 hover:bg-[#f8f6f3] text-[#bfa76a] font-medium border-t border-[#e7d7b6]"
                onClick={() => { window.location.href = '/login'; }}
              >
                Logout
              </button>
            </motion.div>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
        {/* Create New Blog Post Section */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-earth-brown mb-6">Create New Blog Post</h2>
          
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
              <Input
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                className="w-full bg-gray-50/50 border-gray-200 rounded-xl"
                placeholder="Enter blog post title..."
              />
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-semibold text-earth-brown mb-2">Cover Image</label>
              <div
                className="w-full h-48 bg-gradient-to-br from-warm-beige via-sage/30 to-luxury-gold rounded-xl flex items-center justify-center cursor-pointer relative"
                onClick={() => fileInputRef.current?.click()}
              >
                {newPost.coverImage ? (
                  <img src={newPost.coverImage} alt="Cover" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center">
                    <Upload className="mx-auto mb-2 text-earth-brown" size={32} />
                    <p className="text-earth-brown">Click to upload or drag & drop</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        setNewPost(prev => ({ ...prev, coverImage: ev.target?.result as string }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
              <div className="bg-white rounded-xl" style={{ border: 'none' }}>
                <ReactQuill
                  value={newPost.content}
                  onChange={(content) => setNewPost({ ...newPost, content })}
                  theme="snow"
                  className="h-48 no-border-quill"
                  modules={{
                    toolbar: [
                      ['bold', 'italic', 'underline'],
                      ['link'],
                      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                      ['code-block']
                    ]
                  }}
                />
              </div>
            </div>

            {/* Tags - improved heading and separation, no border, no bottom border */}
            <div className="pt-2 pb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-base font-bold text-[#BFA76A] tracking-wide">Tags</label>
                <span className="text-xs text-[#8C7B5A]">Add relevant keywords</span>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag..."
                  className="flex-1 bg-[#F5ECD6] border-[#E5DCC3] rounded-xl text-[#8C7B5A]"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                />
                <Button onClick={handleAddTag} size="sm" className="bg-[#BFA76A] hover:bg-[#A68B5B] text-white">
                  <Plus size={16} />
                </Button>
                <Select>
                  <SelectTrigger className="w-32 bg-[#F5ECD6] border-[#E5DCC3] rounded-xl text-[#8C7B5A]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {newPost.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1 bg-[#E5DCC3] text-[#8C7B5A] shadow-none border-none">
                    <span>{tag}</span>
                    <X 
                      size={14} 
                      className="cursor-pointer hover:text-red-500" 
                      onClick={() => handleRemoveTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            {/* Blogger Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Blogger Name</label>
                <Input
                  value={newPost.bloggerName}
                  onChange={(e) => setNewPost({ ...newPost, bloggerName: e.target.value })}
                  className="w-full bg-gray-50/50 border-gray-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Blogger Role</label>
                <Select value={newPost.bloggerRole} onValueChange={(value) => setNewPost({ ...newPost, bloggerRole: value })}>
                  <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Editor">Editor</SelectItem>
                    <SelectItem value="Writer">Writer</SelectItem>
                    <SelectItem value="Contributor">Contributor</SelectItem>
                    <SelectItem value="Guest">Guest Author</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Publish Button */}
            <div className="flex items-center justify-between pt-4">
              <Button
                onClick={handlePublishPost}
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Publish Post
              </Button>
              <p className="text-sm text-gray-500">Note: Posts are subject to admin review before publishing.</p>
            </div>
          </div>
        </motion.section>

        {/* Engagement Overview Section */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-earth-brown mb-6">Engagement Overview</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Comment */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Add a Comment</h3>
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment here..."
                className="min-h-32 bg-gray-50/50 border-gray-200 rounded-xl resize-none"
              />
              <Button
                onClick={handleAddComment}
                className="mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl"
              >
                Add Comment
              </Button>
            </div>

            {/* Reactions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Reactions</h3>
              <div className="space-y-3">
                <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
                  <ThumbsUp className="mr-2" size={16} />
                  120
                </Button>
                <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
                  <Heart className="mr-2" size={16} />
                  85
                </Button>
                <Button className="w-full justify-start bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
                  <Smile className="mr-2" size={16} />
                  30
                </Button>
              </div>
            </div>
          </div>

          {/* Filter Posts */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Filter Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select>
                <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
                  <SelectValue placeholder="Filter by Tag" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tags</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
                  <SelectValue placeholder="Filter by Blogger Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="writer">Writer</SelectItem>
                  <SelectItem value="contributor">Contributor</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="bg-gray-50/50 border-gray-200 rounded-xl">
                  <SelectValue placeholder="Filter by Blogger Name" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Authors</SelectItem>
                  <SelectItem value="sarah">Sarah Chen</SelectItem>
                  <SelectItem value="alex">Alex Johnson</SelectItem>
                  <SelectItem value="maria">Maria Rodriguez</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.section>

        {/* Featured Articles Section */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-earth-brown mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post._id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden cursor-pointer"
                onClick={() => setSelectedBlog(post)}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <MessageSquare className="mr-1" size={14} />
                        {post.comments} Comments
                      </span>
                      <span className="flex items-center">
  <Heart className="mr-1" size={14} />
  {Object.values(post.reactions).reduce((sum, count) => sum + count, 0)} Reactions
</span>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-xl">
                      <Edit3 size={14} className="mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recent Posts Section */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-earth-brown mb-6">Recent Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post, index) => (
              <motion.div
                key={post._id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden cursor-pointer"
                onClick={() => handleBlogClick(post._id)}
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">
                    By {post.bloggerName} on {new Date(post.publishDate).toLocaleDateString()}
                  </p>
                  <Button size="sm" variant="outline" className="w-full rounded-xl">
                    <Edit3 size={14} className="mr-1" />
                    Edit
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Blog Detail Modal */}
{selectedBlog && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={() => setSelectedBlog(null)}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#cbb88a]"></div>
        </div>
      ) : (
        <>
          {/* Hero Image */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={selectedBlog.coverImage}
              alt={selectedBlog.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-3xl font-bold text-white mb-2">{selectedBlog.title}</h1>
              <div className="flex items-center text-white/80 text-sm">
                <User size={16} className="mr-1" />
                <span className="mr-4">{selectedBlog.bloggerName}</span>
                <Calendar size={16} className="mr-1" />
                <span>{new Date(selectedBlog.publishDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="prose max-w-none mb-6" dangerouslySetInnerHTML={{ __html: selectedBlog.content }} />

            {/* Tags */}
            {selectedBlog.tags && selectedBlog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedBlog.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="rounded-full bg-[#e7d7b6] text-[#4d3c2b]">
                    <Tag size={12} className="mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center">
                <Eye size={16} className="mr-1" />
                <span>1.2K views</span>
              </div>
              <div className="flex items-center">
                <MessageSquare size={16} className="mr-1" />
                <span>{selectedBlog.comments || 0} comments</span>
              </div>
              <div className="flex items-center">
  <Heart size={16} className="mr-1" />
  <span>{Object.values(selectedBlog.reactions).reduce((sum, count) => sum + count, 0)} reactions</span>
</div>
            </div>

           {/* Related Reads */}
<div className="mt-8">
  <h3 className="text-xl font-bold text-gray-800 mb-4">Related Reads</h3>
  <div className="space-y-3">
    {blogPosts && blogPosts.length > 0 ? (
      blogPosts
        .filter(post => post._id !== selectedBlog._id)
        .slice(0, 3)
        .map((post) => (
          <div key={post._id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <h4 className="font-semibold text-gray-800">{post.title}</h4>
              <p className="text-sm text-gray-500">
                {post.excerpt ? post.excerpt.substring(0, 80) + '...' : 'No excerpt available'}
              </p>
            </div>
          </div>
        ))
    ) : (
      <p className="text-gray-500">No related posts available</p>
    )}
  </div>
</div>
          </div>
        </>
      )}

      {/* Close Button */}
      <Button
        onClick={() => setSelectedBlog(null)}
        className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 rounded-full"
        size="sm"
      >
        <X size={16} />
      </Button>
    </motion.div>
  </motion.div>
)}

      {/* Footer */}
      <footer className="w-full py-6 px-8 flex flex-col md:flex-row items-center justify-between bg-white/60 mt-8 border-t border-earth-brown/10">
        <div className="flex gap-6 mb-4 md:mb-0">
          <a href="#" className="text-earth-brown hover:underline">Resources</a>
          <a href="#" className="text-earth-brown hover:underline">Legal</a>
        </div>
        <div className="text-earth-brown/70 text-sm mt-4 md:mt-0">&copy; {new Date().getFullYear()} FashionForge. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default BlogPage;