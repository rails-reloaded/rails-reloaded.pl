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
  text = "Whole railway regions as one world. The world is split into 1 km sectors and only those around the camera are loaded, with the terrain streamed in step, so memory does not grow with the size of the world."
  home = true
[[highlights]]
  title = "Texture Streaming"
  text = "Terrain textures are streamed region by region: full detail is kept only within the draw distance and released a while after a region is left."
  home = true
[[highlights]]
  title = "Global Illumination"
  text = "Real-time global illumination (SDFGI) takes the sky's ambient light and reflections, and auto exposure meters the picture like a camera, so a cab and the world outside its windows are lit right at once."
  home = true
[[highlights]]
  title = "Vehicle Physics"
  text = "Every simulator brings its vehicle physics as a plugin. MaSzyna Reloaded runs MaSzyna's own physics model, developed and proven over many years."
  home = true
[[highlights]]
  title = "Multiplatform"
  text = "Released for 64-bit Windows and Linux. The Linux builds target glibc 2.34, so they start on Ubuntu 22.04, Debian 12 and Mint as well as on current distributions."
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
    title = "PBR"
    text = "Physically based materials: vehicles and sceneries react to light as real surfaces do."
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
