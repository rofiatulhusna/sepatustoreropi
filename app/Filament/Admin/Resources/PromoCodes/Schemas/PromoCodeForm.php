<?php

namespace App\Filament\Admin\Resources\PromoCodes\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;

class PromoCodeForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('code')
                    ->label('Promo Code')
                    ->required()
                    ->maxLength(255),

                TextInput::make('discount_amount')
                    ->label('Discount Amount')
                    ->numeric()
                    ->required()
                    ->prefix('IDR'),
            ]);
    }
}

