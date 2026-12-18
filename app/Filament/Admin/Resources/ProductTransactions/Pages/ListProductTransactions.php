<?php

namespace App\Filament\Admin\Resources\ProductTransactions\Pages;

use App\Filament\Admin\Resources\ProductTransactions\ProductTransactionResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListProductTransactions extends ListRecords
{
    protected static string $resource = ProductTransactionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
