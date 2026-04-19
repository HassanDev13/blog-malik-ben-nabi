<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\CategoryAttribute;
use App\Models\AttributeOption;
use App\Models\Purchase;
use App\Models\Client;
use App\Models\ProductAttribute;
use Inertia\Inertia;

class PricingAssistantController extends Controller
{
    public function index()
    {
        $categories = Category::where('active', true)->get();
        $attributes = CategoryAttribute::orderBy('display_order')->get();
        $options = AttributeOption::all();

        // Let's get past purchases for the pricing logic.
        $recentPurchases = Purchase::where('status', 'completed')
            ->where('created_at', '>=', now()->subMonths(12))
            ->get(['id', 'category_id', 'final_price_da', 'quality_score_pct']);

        return Inertia::render('PricingAssistant', [
            'categories' => $categories,
            'category_attributes' => $attributes,
            'attribute_options' => $options,
            'past_purchases' => $recentPurchases,
            'buyer_name' => auth()->user()->name ?? 'Unknown Buyer',
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_name' => 'required|string',
            'client_id_type' => 'required|string',
            'client_id_num' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'quality_score_pct' => 'required|numeric',
            'final_price_da' => 'required|numeric',
            'selected_options' => 'required|array', // key: attr_id, value: opt_id
        ]);

        $client = Client::firstOrCreate(
            ['id_number' => $validated['client_id_num']],
            ['full_name' => $validated['client_name'], 'id_type' => $validated['client_id_type']]
        );

        $purchase = Purchase::create([
            'client_id' => $client->id,
            'category_id' => $validated['category_id'],
            'buyer_user_id' => auth()->id(),
            'final_price_da' => $validated['final_price_da'],
            'quality_score_pct' => $validated['quality_score_pct'],
            'status' => 'completed',
        ]);

        foreach ($validated['selected_options'] as $attrId => $optId) {
            $attr = CategoryAttribute::find($attrId);
            $opt = AttributeOption::find($optId);
            if ($attr && $opt) {
                ProductAttribute::create([
                    'purchase_id' => $purchase->id,
                    'attribute_id' => $attrId,
                    'key' => $attr->key,
                    'value' => $opt->value,
                    'score' => $opt->score,
                ]);
            }
        }

        return redirect()->back()->with('success', 'Transaction completed successfully');
    }
}
