<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $names = ['شروط النهضة', 'مشكلات الحضارة', 'الفكر الإسلامي', 'التغيير الاجتماعي', 'الثقافة والتربية'];
        $name = fake()->unique()->randomElement($names);
        
        return [
            'name' => $name,
            'slug' => \Illuminate\Support\Str::slug($name),
        ];
    }
}
