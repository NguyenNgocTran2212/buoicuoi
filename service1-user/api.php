<?php
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;

Route::get('/users', function () {
    if (!Schema::hasTable('users')) {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('password');
        });
        DB::table('users')->insert([
            ['name' => 'Nguyễn Văn A', 'password' => '123456'],
            ['name' => 'Trần Thị B', 'password' => 'abcdef'],
        ]);
    }
    return response()->json(DB::table('users')->get());
});
