+++
title = "Simulators"
short = "Simulators"
kind = "Product"
aliases = ["/simulator/"]
layout = "product"
weight = 4
step = "Drive"
tagline = "Drive the worlds you build."
description = "Simulators built on the Rails Reloaded platform. The first is MaSzyna Reloaded, an open-source railway simulator on Godot Engine."

[[highlights]]
  title = "Big World"
  text = "Whole railway regions as one world. The world is split into 1 km sectors and only those around the camera are loaded, so memory does not grow with the size of the world."
  home = true
[[highlights]]
  title = "Models and Textures Streaming"
  text = "Models and textures load as the camera comes near and are released after it leaves, with full detail kept only within the draw distance, so the simulation does not stall."
  home = true
[[highlights]]
  title = "Modern Graphics"
  text = "Physically based materials, real-time global illumination (SDFGI) and auto exposure that meters the picture like a camera, so a cab and the world outside its windows are lit right at once."
  home = true
[[highlights]]
  title = "Multiplayer"
  text = "Drivers share one world and run their trains on it together."
  home = true
[[highlights]]
  title = "Realistic Physics"
  text = "Every simulator brings its vehicle physics as a plugin. MaSzyna Reloaded runs MaSzyna's own physics model, developed and proven over many years."
  home = true
[[highlights]]
  title = "Hardware Consoles"
  text = "Not only the keyboard: trains are driven with gamepads and with dedicated driver's desks, built like the controls of a real cab."
  home = true
[[highlights]]
  title = "Environment Simulation"
  text = "The world keeps the weather and the season of its date: rain, snow and sleet fall, snow lies and melts, the ground wets and dries, puddles form and the wind gusts."
  home = true

[[simulators]]
  name = "MaSzyna Reloaded"
  slug = "maszyna-reloaded"
  open = true
  status = "Alpha"
  platforms = ["Windows 64-bit", "Linux 64-bit"]
  website = "https://maszyna-reloaded.pl/"
  download = "https://maszyna-reloaded.pl/pobierz/"
  screenshot = "img/simulators/maszyna-reloaded-screen.jpg"
  caption = "Screen from MaSzyna Reloaded"
  text = """MaSzyna Reloaded is an open-source railway simulator built on Godot Engine and the Rails \
Reloaded core. It is a fork of [MaSzyna](https://eu07.pl/), the Polish railway vehicle simulator: \
it keeps MaSzyna's proven vehicle physics and brings modern rendering and open tools. It runs on \
the data of the base MaSzyna."""
  [[simulators.highlights]]
    title = "Modern UI"
    text = "New menus, settings and HUD, usable with a mouse, a keyboard or a gamepad."
  [[simulators.highlights]]
    title = "DLC and mods"
    text = "Vehicles, sceneries and other content come as DLC packs and mods added to the game."
  [[simulators.highlights]]
    title = "Multi-monitor"
    text = "The game plays on the screen of your choice and fills whichever screen it is moved to."
  [[simulators.highlights]]
    title = "PBR and Global Illumination"
    text = "Physically based materials lit by real-time global illumination (SDFGI), with auto exposure, so a cab and the world outside its windows are lit right at once."
  [[simulators.highlights]]
    title = "Weather system"
    text = "Changing weather conditions with rain, storms and thunder, heard and seen from the cab."
+++

A simulator is where every part of the workflow meets. Vehicles from the Vehicle Editor run on
worlds from the Scenery Editor, both described by the Open Specification and run by the open-source
core.

Each simulator is a Godot Engine game built from the core and the plugins it needs. The physics of
the vehicles, the cabs and the formats they come in are plugins, so one platform carries different
simulations.
