<?php

use Illuminate\Support\Facades\Route;

// Main route - show product inventory manager
Route::get('/', function () {
    return view('app');
});

Route::get('/products', function () {
    return view('app');
});

Route::get('/products/create', function () {
    return view('app');
});

Route::get('/products/{id}/edit', function () {
    return view('app');
});
