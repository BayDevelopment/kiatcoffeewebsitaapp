<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string|null $no_toko
 * @property string|null $logo
 */
class Setting extends Model
{
    protected $fillable = ['no_toko', 'logo'];
}
