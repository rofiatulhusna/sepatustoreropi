<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Shoe;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class HeelsCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $disk = Storage::disk(config('filament.default_filesystem_disk'));
        $files = [
            'brands/luna-heels.svg' => public_path('assets/img/brand/luna-heels.svg'),
            'brands/belle-femme.svg' => public_path('assets/img/brand/belle-femme.svg'),
            'categories/womens-heels.jpg' => public_path('assets/img/product/womens-heels-belle-blue.jpg'),
            'shoes/womens-heels-luna-pink.jpg' => public_path('assets/img/product/womens-heels-luna-pink.jpg'),
            'shoes/womens-heels-luna-black.jpg' => public_path('assets/img/product/womens-heels-luna-black.jpg'),
            'shoes/womens-heels-belle-blue.jpg' => public_path('assets/img/product/womens-heels-belle-blue.jpg'),
        ];

        foreach ($files as $destination => $source) {
            if (! File::exists($source)) {
                throw new RuntimeException("Catalog image not found: {$source}");
            }

            if (! $disk->put($destination, File::get($source))) {
                throw new RuntimeException("Unable to store catalog image: {$destination}");
            }
        }

        $brands = collect([
            'Luna Heels' => 'brands/luna-heels.svg',
            'Belle Femme' => 'brands/belle-femme.svg',
        ])->mapWithKeys(fn (string $logo, string $name) => [
            $name => Brand::firstOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'logo' => $logo],
            ),
        ]);

        $category = Category::firstOrCreate(
            ['slug' => 'heels-wanita'],
            [
                'name' => 'Heels Wanita',
                'icon' => 'categories/womens-heels.jpg',
            ],
        );

        $shoes = [
            [
                'name' => 'Luna Stiletto Pink',
                'brand' => 'Luna Heels',
                'thumbnail' => 'shoes/womens-heels-luna-pink.jpg',
                'price' => 459000,
                'stock' => 12,
                'about' => 'Stiletto warna pink nude dengan desain elegan untuk acara formal maupun gaya sehari-hari.',
            ],
            [
                'name' => 'Luna Pump Classic Black',
                'brand' => 'Luna Heels',
                'thumbnail' => 'shoes/womens-heels-luna-black.jpg',
                'price' => 499000,
                'stock' => 10,
                'about' => 'Pump hitam klasik dengan siluet ramping, mudah dipadukan untuk acara kerja dan pesta.',
            ],
            [
                'name' => 'Belle Femme Heels Biru',
                'brand' => 'Belle Femme',
                'thumbnail' => 'shoes/womens-heels-belle-blue.jpg',
                'price' => 429000,
                'stock' => 8,
                'about' => 'Sepatu heels biru dengan tampilan anggun, cocok untuk melengkapi koleksi gaya feminin.',
            ],
        ];

        foreach ($shoes as $attributes) {
            $brand = $brands->get($attributes['brand']);
            unset($attributes['brand']);

            $shoe = Shoe::firstOrCreate(
                ['slug' => Str::slug($attributes['name'])],
                [
                    ...$attributes,
                    'category_id' => $category->id,
                    'brand_id' => $brand->id,
                    'is_popular' => false,
                ],
            );

            if ($shoe->wasRecentlyCreated) {
                $shoe->sizes()->createMany(
                    collect(range(36, 40))
                        ->map(fn (int $size) => ['size' => (string) $size])
                        ->all(),
                );
            }
        }
    }
}