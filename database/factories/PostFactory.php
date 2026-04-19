<?php

namespace Database\Factories;

use App\Models\Post;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Post>
 */
class PostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titles = [
            'تحليل مفهوم القابلية للاستعمار عند مالك بن نبي',
            'شروط النهضة: الطريق إلى بناء الإنسان والحضارة',
            'أزمة الثقافة في المجتمعات الإسلامية المعاصرة',
            'منطق العمل والحركة في فكر مالك بن نبي',
            'دراسة في كتاب الظاهرة القرآنية',
            'مستقبل الحضارة: رؤية نقدية من منظور بن نبي',
            'جدلية الفكرة والعمل في النهوض المجتمعي',
            'دور المثقف في توجيه الحركة التاريخية',
        ];

        $newsTitles = [
            'إطلاق الكرسي العلمي مالك بن نبي للدراسات الحضارية',
            'ندوة فكرية حول دور المثقف في التغيير الاجتماعي',
            'إصدار كتاب جديد يترجم أخر أبحاث الكرسي',
            'فتح باب التسجيل في مسابقة أفضل بحث حضاري',
            'دعوة للمساهمة في العدد القادم من مجلة الكرسي',
        ];

        $type = fake()->randomElement(['post', 'news']);
        $title = $type === 'post' ? fake()->randomElement($titles) : fake()->randomElement($newsTitles);

        return [
            'title' => $title,
            'slug' => \Illuminate\Support\Str::slug($title) . '-' . fake()->numberBetween(1, 1000),
            'content' => '<p>هذا نص افتراضي باللغة العربية يحاكي المحتوى العلمي الذي سيتم نشره في منصة الكرسي العلمي مالك بن نبي. يهدف هذا المحتوى إلى تقديم دراسة معمقة في قضايا الحضارة والنهضة، مستنداً إلى الإرث الفكري الغني للراحل مالك بن نبي.</p><p>إن بناء الحضارة في فكر بن نبي يقوم على ثلاثة عناصر أساسية: الإنسان، والتراب، والوقت. ومن خلال هذا المقال نستعرض كيف يمكن تفعيل هذه العناصر في واقعنا المعاصر لتحقيق النهضة المرجوة.</p>',
            'category_id' => \App\Models\Category::inRandomOrder()->first()?->id ?? \App\Models\Category::factory(),
            'user_id' => \App\Models\User::first()?->id ?? \App\Models\User::factory(),
            'status' => 'published',
            'type' => $type,
            'is_featured' => fake()->boolean(20),
            'published_at' => now(),
            'image' => 'https://picsum.photos/seed/'.fake()->word().'/1200/800',
        ];
    }
}
