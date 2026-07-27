<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Orangtua extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'orangtua';
    protected $fillable = ['user_id', 'nama', 'telepon', 'pekerjaan', 'alamat'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function siswa()
    {
        return $this->belongsToMany(Siswa::class, 'orangtua_siswa')
            ->withPivot('hubungan')
            ->withTimestamps();
    }
}
