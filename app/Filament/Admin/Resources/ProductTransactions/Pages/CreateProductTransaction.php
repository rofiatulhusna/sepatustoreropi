<?php

namespace App\Filament\Admin\Resources\ProductTransactions\Pages;

use App\Filament\Admin\Resources\ProductTransactions\ProductTransactionResource;
use Filament\Resources\Pages\CreateRecord;

class CreateProductTransaction extends CreateRecord
{
    protected static string $resource = ProductTransactionResource::class;
}
