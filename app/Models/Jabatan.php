<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Jabatan extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'jabatan';
    protected $fillable = ['nama', 'tingkat'];
    protected $casts = ['tingkat' => 'integer'];

    public function organisasi()
    {
        return $this->hasMany(Organisasi::class, 'jabatan_id');
    }
}
