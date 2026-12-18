<?php

namespace App\Filament\Admin\Resources\Categories\Schemas;

use Filament\Forms\Components;
use Filament\Schemas\Schema;

class CategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Components\TextInput::make('name')
                ->required()
                ->maxLength(255),

                Components\FileUpload::make('icon')
                ->image()
                ->required(),
            ]);
    }
}
