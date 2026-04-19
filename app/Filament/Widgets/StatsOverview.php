<?php

namespace App\Filament\Widgets;

use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('إجمالي المقالات', \App\Models\Post::count())
                ->description('المقالات المنشورة والمسودة')
                ->descriptionIcon('heroicon-m-document-text')
                ->color('success'),
            Stat::make('إجمالي المستخدمين', \App\Models\User::count())
                ->description('المستخدمين المسجلين')
                ->descriptionIcon('heroicon-m-users')
                ->color('primary'),
            Stat::make('إجمالي التصنيفات', \App\Models\Category::count())
                ->description('تصنيفات المحتوى')
                ->descriptionIcon('heroicon-m-tag')
                ->color('warning'),
            Stat::make('مقالات اليوم', \App\Models\Post::whereDate('created_at', today())->count())
                ->description('المقالات التي أضيفت اليوم')
                ->descriptionIcon('heroicon-m-calendar')
                ->color('info'),
        ];
    }
}
