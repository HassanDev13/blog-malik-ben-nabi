<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use App\Models\Category;
use App\Models\CategoryAttribute;
use App\Models\AttributeOption;
use App\Models\Purchase;
use App\Models\ProductAttribute;

class PricingAssistantSeeder extends Seeder
{
    public function run(): void
    {
        // Disable FK checks and truncate
        Schema::disableForeignKeyConstraints();
        ProductAttribute::truncate();
        Purchase::truncate();
        AttributeOption::truncate();
        CategoryAttribute::truncate();
        Category::truncate();
        Schema::enableForeignKeyConstraints();

        /* =========================================
           FURNITURE CATEGORIES
           ========================================= */

        // 1. Salons & Canapés
        $sofaId = Category::insertGetId([
            'name_ar' => 'صالونات وأرائك',
            'name_fr' => 'Salons & Canapés',
            'icon' => 'Armchair',
            'base_price_min_da' => 20000,
            'base_price_max_da' => 120000,
            'active' => true,
        ]);

        $sofaStruct = CategoryAttribute::insertGetId([
            'category_id' => $sofaId, 'key' => 'structure', 'label_ar' => 'الهيكل العام والخشب', 'label_fr' => 'Structure et Bois', 'weight_pct' => 40, 'is_red_flag' => true, 'display_order' => 1,
        ]);
        $sofaStain = CategoryAttribute::insertGetId([
            'category_id' => $sofaId, 'key' => 'stains', 'label_ar' => 'القماش (بقع / روائح)', 'label_fr' => 'Tissu (Tâches/Odeurs)', 'weight_pct' => 30, 'is_red_flag' => true, 'display_order' => 2,
        ]);
        $sofaFoam = CategoryAttribute::insertGetId([
            'category_id' => $sofaId, 'key' => 'foam', 'label_ar' => 'حالة الإسفنج والجلوس', 'label_fr' => 'État de la mousse/Assise', 'weight_pct' => 30, 'is_red_flag' => false, 'display_order' => 3,
        ]);

        AttributeOption::insert([
            // Structure
            ['attribute_id' => $sofaStruct, 'value' => 'perfect', 'label_ar' => 'ممتاز / سليم', 'label_fr' => 'Intact', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $sofaStruct, 'value' => 'used', 'label_ar' => 'خدوش خفيفة', 'label_fr' => 'Rayures légères', 'score' => 2, 'triggers_flag' => false],
            ['attribute_id' => $sofaStruct, 'value' => 'broken', 'label_ar' => 'مكسور / غير صالح', 'label_fr' => 'Cassé', 'score' => 0, 'triggers_flag' => true],
            // Stains
            ['attribute_id' => $sofaStain, 'value' => 'clean', 'label_ar' => 'نظيف تماماً', 'label_fr' => 'Propre', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $sofaStain, 'value' => 'washable', 'label_ar' => 'بقع قابلة للغسل', 'label_fr' => 'Tâches lavables', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $sofaStain, 'value' => 'mold', 'label_ar' => 'عفن / ممزق', 'label_fr' => 'Déchiré ou Odeur', 'score' => 0, 'triggers_flag' => true],
            // Foam
            ['attribute_id' => $sofaFoam, 'value' => 'firm', 'label_ar' => 'قوي ومريح', 'label_fr' => 'Ferme et confortable', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $sofaFoam, 'value' => 'medium', 'label_ar' => 'هبوط خفيف', 'label_fr' => 'Affaissement léger', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $sofaFoam, 'value' => 'bad', 'label_ar' => 'هابط جداً (تالف)', 'label_fr' => 'Totalement affaissé', 'score' => 0, 'triggers_flag' => false],
        ]);

        // 2. Lits & Chambres (Parent Category)
        $bedId = Category::insertGetId([
            'parent_id' => null,
            'name_ar' => 'غرف نوم وأسرة',
            'name_fr' => 'Chambres & Lits',
            'icon' => 'Bed',
            'base_price_min_da' => 0,
            'base_price_max_da' => 0,
            'active' => true,
        ]);

        // Subcategories for Bed
        Category::insert([
            [
                'parent_id' => $bedId,
                'name_ar' => 'سرير بسيط',
                'name_fr' => 'Lit Simple',
                'icon' => 'Bed',
                'base_price_min_da' => 10000,
                'base_price_max_da' => 30000,
                'active' => true,
            ],
            [
                'parent_id' => $bedId,
                'name_ar' => 'سرير بصندوق تخزين',
                'name_fr' => 'Lit avec Rangement',
                'icon' => 'Bed',
                'base_price_min_da' => 20000,
                'base_price_max_da' => 60000,
                'active' => true,
            ],
            [
                'parent_id' => $bedId,
                'name_ar' => 'سرير فاخر (لوكس)',
                'name_fr' => 'Lit de Luxe',
                'icon' => 'Star',
                'base_price_min_da' => 50000,
                'base_price_max_da' => 200000,
                'active' => true,
            ],
            [
                'parent_id' => $bedId,
                'name_ar' => 'سرير معدني',
                'name_fr' => 'Lit en Métal',
                'icon' => 'Bed',
                'base_price_min_da' => 8000,
                'base_price_max_da' => 25000,
                'active' => true,
            ]
        ]);

        $bedWood = CategoryAttribute::insertGetId([
            'category_id' => $bedId, 'key' => 'wood', 'label_ar' => 'حالة الخشب / الطلاء', 'label_fr' => 'État du Bois/Peinture', 'weight_pct' => 50, 'is_red_flag' => true, 'display_order' => 1,
        ]);
        $bedParts = CategoryAttribute::insertGetId([
            'category_id' => $bedId, 'key' => 'parts', 'label_ar' => 'اكتمال القطع (مسامير/ألواح)', 'label_fr' => 'Pièces complètes', 'weight_pct' => 50, 'is_red_flag' => true, 'display_order' => 2,
        ]);

        AttributeOption::insert([
            // Wood
            ['attribute_id' => $bedWood, 'value' => 'perfect', 'label_ar' => 'كالجديد', 'label_fr' => 'Comme neuf', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $bedWood, 'value' => 'used', 'label_ar' => 'خدوش مقبولة', 'label_fr' => 'Rayures acceptables', 'score' => 2, 'triggers_flag' => false],
            ['attribute_id' => $bedWood, 'value' => 'broken', 'label_ar' => 'خشب تالف/مبلل', 'label_fr' => 'Bois pourri/Mouillé', 'score' => 0, 'triggers_flag' => true],
            // Parts
            ['attribute_id' => $bedParts, 'value' => 'complete', 'label_ar' => 'كاملة', 'label_fr' => 'Complet', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $bedParts, 'value' => 'missing_minor', 'label_ar' => 'نقص طفيف', 'label_fr' => 'Manques mineurs', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $bedParts, 'value' => 'missing_major', 'label_ar' => 'ناقص هياكل أساسية', 'label_fr' => 'Manque structurel', 'score' => 0, 'triggers_flag' => true],
        ]);

        // 3. Tables à manger (Dining Tables)
        $tableId = Category::insertGetId([
            'name_ar' => 'طاولات الطعام والكراسي',
            'name_fr' => 'Tables à manger & Chaises',
            'icon' => 'LayoutGrid',
            'base_price_min_da' => 15000,
            'base_price_max_da' => 80000,
            'active' => true,
        ]);
        
        $tableSurface = CategoryAttribute::insertGetId([
            'category_id' => $tableId, 'key' => 'surface', 'label_ar' => 'سطح الطاولة (زجاج/خشب)', 'label_fr' => 'Surface de table', 'weight_pct' => 50, 'is_red_flag' => true, 'display_order' => 1,
        ]);
        $tableChairs = CategoryAttribute::insertGetId([
            'category_id' => $tableId, 'key' => 'chairs', 'label_ar' => 'حالة الكراسي', 'label_fr' => 'État des chaises', 'weight_pct' => 50, 'is_red_flag' => false, 'display_order' => 2,
        ]);

        AttributeOption::insert([
            // Surface
            ['attribute_id' => $tableSurface, 'value' => 'perfect', 'label_ar' => 'سليم تماماً', 'label_fr' => 'Parfait', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $tableSurface, 'value' => 'scratched', 'label_ar' => 'خدوش سطحية', 'label_fr' => 'Rayures en surface', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $tableSurface, 'value' => 'broken', 'label_ar' => 'مكسور', 'label_fr' => 'Cassé/Fissuré', 'score' => 0, 'triggers_flag' => true],
            // Chairs
            ['attribute_id' => $tableChairs, 'value' => 'all_perfect', 'label_ar' => 'جميعها سليمة', 'label_fr' => 'Toutes intacts', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $tableChairs, 'value' => 'some_broken', 'label_ar' => 'بعضها يحتاج صيانة', 'label_fr' => 'Quelques réparations', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $tableChairs, 'value' => 'missing', 'label_ar' => 'أغلبها مفقود/مكسور', 'label_fr' => 'Majorité manquante/cassée', 'score' => 0, 'triggers_flag' => false],
        ]);

        // 4. Armoires / Wardrobes
        $wardrobeId = Category::insertGetId([
            'name_ar' => 'خزائن (خزائن ملابس)',
            'name_fr' => 'Armoires & Dressings',
            'icon' => 'Box',
            'base_price_min_da' => 15000,
            'base_price_max_da' => 100000,
            'active' => true,
        ]);

        $wardrobeDoors = CategoryAttribute::insertGetId([
            'category_id' => $wardrobeId, 'key' => 'doors', 'label_ar' => 'حالة الأبواب والمفصلات', 'label_fr' => 'Portes et Charnières', 'weight_pct' => 60, 'is_red_flag' => true, 'display_order' => 1,
        ]);
        $wardrobeBase = CategoryAttribute::insertGetId([
            'category_id' => $wardrobeId, 'key' => 'base', 'label_ar' => 'قاعدة الخزانة', 'label_fr' => 'Base/Fond', 'weight_pct' => 40, 'is_red_flag' => false, 'display_order' => 2,
        ]);

        AttributeOption::insert([
            // Doors
            ['attribute_id' => $wardrobeDoors, 'value' => 'smooth', 'label_ar' => 'تعمل بسلاسة', 'label_fr' => 'S\'ouvrent facilement', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $wardrobeDoors, 'value' => 'stuck', 'label_ar' => 'صعوبة بالفتح/نقص مفصلات', 'label_fr' => 'Difficiles à ouvrir', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $wardrobeDoors, 'value' => 'broken', 'label_ar' => 'مكسورة بوضوح', 'label_fr' => 'Cassées ou manquantes', 'score' => 0, 'triggers_flag' => true],
            // Base
            ['attribute_id' => $wardrobeBase, 'value' => 'solid', 'label_ar' => 'صلبة ومستقيمة', 'label_fr' => 'Solide et droite', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $wardrobeBase, 'value' => 'warped', 'label_ar' => 'اعوجاج طفيف', 'label_fr' => 'Légèrement déformée', 'score' => 1, 'triggers_flag' => false],
            ['attribute_id' => $wardrobeBase, 'value' => 'rot', 'label_ar' => 'تآكل أو رطوبة', 'label_fr' => 'Pourriture/Humidité', 'score' => 0, 'triggers_flag' => false],
        ]);


        // Tech items added back minimally so they still exist if needed
        $phoneId = Category::insertGetId([
            'name_ar' => 'أجهزة ذكية متفرقة',
            'name_fr' => 'Smartphones & Tablettes',
            'icon' => 'Smartphone',
            'base_price_min_da' => 10000,
            'base_price_max_da' => 80000,
            'active' => true,
        ]);
        $phoneScreen = CategoryAttribute::insertGetId([
            'category_id' => $phoneId, 'key' => 'screen', 'label_ar' => 'حالة الشاشة', 'label_fr' => 'État de l\'écran', 'weight_pct' => 100, 'is_red_flag' => true, 'display_order' => 1,
        ]);
        AttributeOption::insert([
            ['attribute_id' => $phoneScreen, 'value' => 'perfect', 'label_ar' => 'ممتازة', 'label_fr' => 'Parfait', 'score' => 3, 'triggers_flag' => false],
            ['attribute_id' => $phoneScreen, 'value' => 'broken', 'label_ar' => 'مكسورة', 'label_fr' => 'Cassé', 'score' => 0, 'triggers_flag' => true],
        ]);
    }
}
