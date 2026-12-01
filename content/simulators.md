+++
title = "Simulators"
short = "Simulators"
kind = "Product"
aliases = ["/simulator/"]
layout = "product"
weight = 4
step = "Drive"
tagline = "Drive the worlds you build."
keywords = ["Big World", "Texture Streaming", "Global Illumination", "Vehicle Physics", "Multiplatform"]
description = "Simulators built on the Rails Reloaded platform. The first is MaSzyna Reloaded, an open-source railway simulator on Godot Engine."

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
+++

A simulator is where every part of the workflow meets. Vehicles from the Vehicle Editor run on
worlds from the Scenery Editor, both described by the Open Specification and run by the open-source
core.

Each simulator is a Godot Engine game built from the core and the plugins it needs. The physics of
the vehicles, the cabs and the formats they come in are plugins, so one platform carries different
simulations.
