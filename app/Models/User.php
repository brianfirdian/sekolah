<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, HasUuids;

    protected $fillable = ['email', 'password', 'nama', 'avatar', 'role_id', 'is_active'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = [
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function siswa()
    {
        return $this->hasOne(Siswa::class);
    }

    public function orangtua()
    {
        return $this->hasOne(Orangtua::class);
    }

    public function berita()
    {
        return $this->hasMany(Berita::class, 'penulis_id');
    }

    public function bankSoal()
    {
        return $this->hasMany(BankSoal::class, 'created_by_id');
    }

    public function quiz()
    {
        return $this->hasMany(Quiz::class, 'created_by_id');
    }

    public function hasRole($roles)
    {
        if (!$this->role) return false;
        return in_array($this->role->name, (array) $roles);
    }
}
