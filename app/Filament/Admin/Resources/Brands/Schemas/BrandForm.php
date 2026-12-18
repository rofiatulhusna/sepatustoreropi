<?php

namespace App\Filament\Admin\Resources\Brands\Schemas;

use Filament\Forms\Components;
use Filament\Schemas\Schema;

class BrandForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Components\TextInput::make('name')
                ->required()
                ->maxLength(255),

                Components\FileUpload::make('logo')
                ->image()
                ->required(),
            ]);
    }
}
