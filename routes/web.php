<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Post;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'featuredPosts' => Post::with(['category', 'author'])->where('status', 'published')->where('is_featured', true)->latest('published_at')->take(3)->get(),
        'recentPosts' => Post::with(['category', 'author'])->where('status', 'published')->where('type', 'post')->latest('published_at')->take(6)->get(),
        'news' => Post::where('status', 'published')->where('type', 'news')->latest('published_at')->take(3)->get(),
    ]);
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/blog', function () {
    return Inertia::render('Blog/Index', [
        'posts' => Post::with(['category', 'author'])
            ->where('status', 'published')
            ->where('type', 'post')
            ->when(request('search'), fn($query, $search) => $query->where('title', 'like', "%{$search}%"))
            ->when(request('category_id'), fn($query, $categoryId) => $query->where('category_id', $categoryId))
            ->latest('published_at')
            ->paginate(12)
            ->withQueryString(),
        'categories' => \App\Models\Category::withCount('posts')->get(),
    ]);
})->name('blog.index');

Route::get('/blog/{post:slug}', function (Post $post) {
    return Inertia::render('Blog/Show', [
        'post' => $post->load(['category', 'author']),
        'relatedPosts' => Post::where('type', $post->type)
            ->where('id', '!=', $post->id)
            ->where('status', 'published')
            ->latest('published_at')
            ->take(3)
            ->get(),
    ]);
})->name('blog.show');

Route::get('/news', function () {
    return Inertia::render('News/Index', [
        'news' => Post::where('status', 'published')
            ->where('type', 'news')
            ->when(request('search'), fn($query, $search) => $query->where('title', 'like', "%{$search}%"))
            ->latest('published_at')
            ->paginate(12)
            ->withQueryString(),
    ]);
})->name('news.index');

Route::get('/join-us', function () {
    return Inertia::render('JoinUs');
})->name('join-us');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::middleware(['auth', 'verified'])->group(function () {
    // Other routes
});

require __DIR__.'/settings.php';
