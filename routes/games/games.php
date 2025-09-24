<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::middleware(['auth'])->group(function () {
    // Rutas de otros juegos
    Route::get('games', function () {
        return Inertia::render('game/index');  //resources\js\pages\game\index.tsx
    })->name('games');

    Route::get('games/{id}', function ($id) {
        return Inertia::render('game/show', [
            'id' => $id
        ]);   //resources\js\pages\game\show.tsx
    })->name('game.details');

    // RUTAS PARA EMPAREJAR CARTAS
    Route::get('machingcards', function () {
        return Inertia::render('machingcards/index'); // resources\js\pages\machingcards\index.tsx
    })->name('machingcards');

    Route::get('machingcards/{id}', function ($id) {
        return Inertia::render('machingcards/show', [
            'id' => $id
        ]); // resources\js\pages\machingcards\show.tsx
    })->name('machingcards.details');

    // RUTAS ALTERNATIVA CORRECTA
    Route::get('drag', function () {
        return Inertia::render('dragdropgame/index'); // resources\js\pages\drag\index.tsx
    })->name('drag');

    Route::get('drag/{id}', function ($id) {
        return Inertia::render('dragdropgame/show', [
            'id' => $id
        ]); // resources\js\pages\machingcards\show.tsx
    })->name('drag.details');

    // RUTAS ALTERNATIVAS IMAGEN - 3
    Route::get('alternatives', function () {
        return Inertia::render('alternatives/index'); // resources\js\pages\alternatives\index.tsx
    })->name('alternatives');

    Route::get('alternatives/{id}', function ($id) {
        return Inertia::render('alternatives/show', [
            'id' => $id
        ]); // resources\js\pages\alternatives\show.tsx
    })->name('alternatives.details');

    // RUTAS TRUE OR FALSE
    Route::get('trueorfalse', function () {
        return Inertia::render('trueorfalse/index'); // resources\js\pages\trueorfalse\index.tsx
    })->name('trueorfalse');

    Route::get('trueorfalse/{id}', function ($id) {
        return Inertia::render('trueorfalse/show', [
            'id' => $id
        ]); // resources\js\pages\trueorfalse\show.tsx
    })->name('trueorfalse.details');

    // RUTAS EMPAREJA PREGUNTA
    Route::get('coupleasks', function () {
        return Inertia::render('coupleasks/index'); // resources\js\pages\coupleasks\index.tsx
    })->name('coupleasks');

    Route::get('coupleasks/{id}', function ($id) {
        return Inertia::render('coupleasks/show', [
            'id' => $id
        ]); // resources\js\pages\coupleasks\show.tsx
    })->name('coupleasks.details');

    // RUTAS ALTERNATIVAS IMAGEN - 2
    Route::get('alternativestwo', function () {
        return Inertia::render('alternativestwo/index'); // resources\js\pages\alternativestwo\index.tsx
    })->name('alternativestwo');

    Route::get('alternativestwo/{id}', function ($id) {
        return Inertia::render('alternativestwo/show', [
            'id' => $id
        ]); // resources\js\pages\alternativestwo\show.tsx
    })->name('alternativestwo.details');

    // RUTAS RULETA DE LA SUERTE
    Route::get('spinroulette', function () {
        return Inertia::render('spinroulette/index'); // resources\js\pages\spinroulette\index.tsx
    })->name('spinroulette');

    Route::get('spinroulette/{id}', function ($id) {
        return Inertia::render('spinroulette/show', [
            'id' => $id
        ]); // resources\js\pages\spinroulette\show.tsx
    })->name('spinroulette.details');
});
