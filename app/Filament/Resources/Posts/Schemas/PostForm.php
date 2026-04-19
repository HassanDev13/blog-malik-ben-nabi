<?php

namespace App\Filament\Resources\Posts\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\RichEditor;
use Illuminate\Support\Str;

use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Tabs;

class PostForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Tabs::make('المقال')
                    ->tabs([
                        Tabs\Tab::make('المحتوى')
                            ->icon('heroicon-m-document-text')
                            ->schema([
                                TextInput::make('title')
                                    ->label('العنوان')
                                    ->required()
                                    ->live(onBlur: true)
                                    ->afterStateUpdated(fn ($set, ?string $state) => $set('slug', Str::slug($state))),
                                TextInput::make('slug')
                                    ->label('الرابط الثابت')
                                    ->required()
                                    ->unique(ignoreRecord: true),
                                RichEditor::make('content')
                                    ->label('المحتوى')
                                    ->required()
                                    ->columnSpanFull(),
                            ]),
                        
                        Tabs\Tab::make('الإعدادات')
                            ->icon('heroicon-m-cog-6-tooth')
                            ->schema([
                                Grid::make(2)
                                    ->schema([
                                        Select::make('status')
                                            ->label('الحالة')
                                            ->options([
                                                'draft' => 'مسودة',
                                                'published' => 'منشور',
                                            ])
                                            ->required()
                                            ->default('draft'),
                                        
                                        Select::make('type')
                                            ->label('النوع')
                                            ->options([
                                                'post' => 'مقال',
                                                'news' => 'أخبار / إعلانات',
                                            ])
                                            ->required()
                                            ->default('post'),

                                        Select::make('category_id')
                                            ->label('التصنيف')
                                            ->relationship('category', 'name')
                                            ->required()
                                            ->searchable()
                                            ->preload(),

                                        Select::make('user_id')
                                            ->label('الكاتب')
                                            ->relationship('author', 'name')
                                            ->required()
                                            ->default(auth()->id())
                                            ->searchable()
                                            ->preload(),
                                    ]),

                                Grid::make(2)
                                    ->schema([
                                        Toggle::make('is_featured')
                                            ->label('مقال مميز')
                                            ->default(false),

                                        DateTimePicker::make('published_at')
                                            ->label('تاريخ النشر'),
                                    ]),
                            ]),
                        
                        Tabs\Tab::make('الوسائط')
                            ->icon('heroicon-m-photo')
                            ->schema([
                                FileUpload::make('image')
                                    ->label('الصورة البارزة')
                                    ->image()
                                    ->directory('blog/posts')
                                    ->columnSpanFull(),
                            ]),
                    ])
                    ->columnSpanFull(),
            ]);
    }
}
