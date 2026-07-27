<?php

namespace Tests\Feature;

use Tests\TestCase;

class ApiSchoolTest extends TestCase
{
    public function test_public_beranda_api_returns_success()
    {
        $response = $this->getJson('/api/beranda');
        $response->assertStatus(200)
                 ->assertJsonStructure(['school_name', 'latest_berita', 'stats', 'kontak']);
    }

    public function test_public_berita_api_returns_success()
    {
        $response = $this->getJson('/api/berita');
        $response->assertStatus(200)
                 ->assertJsonStructure(['berita', 'kategori']);
    }

    public function test_public_kurikulum_api_returns_success()
    {
        $response = $this->getJson('/api/kurikulum');
        $response->assertStatus(200)
                 ->assertJsonStructure(['kurikulum']);
    }

    public function test_public_organisasi_api_returns_success()
    {
        $response = $this->getJson('/api/organisasi');
        $response->assertStatus(200)
                 ->assertJsonStructure(['organisasi']);
    }

    public function test_user_login_with_valid_credentials()
    {
        $response = $this->postJson('/api/auth/login', [
            'email' => 'superadmin@sekolahku.id',
            'password' => 'password123'
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure(['token', 'user']);
    }
}
