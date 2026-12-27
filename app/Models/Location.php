<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    protected $fillable = ['name', 'address', 'phone', 'email', 'weekday_hours', 'weekend_hours', 'embed_url'];
}
