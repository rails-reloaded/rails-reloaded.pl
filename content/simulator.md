+++
title = "Rails Reloaded Simulator"
short = "Simulator"
kind = "Product"
layout = "product"
weight = 4
step = "Drive"
tagline = "Drive the worlds you build."
description = "The Rails Reloaded Simulator runs big streamed worlds with road traffic, a simulated sky and weather on the open-source Rails Reloaded core."
screen = "simulator"
caption = "A train on a streamed world"
[[features]]
  title = "Big worlds"
  text = "A world is split into 1 km sectors. Only the sectors around the camera are loaded, and the terrain streams with them."
[[features]]
  title = "Road traffic"
  text = "Cars, buses and lorries drive the roads of the loaded sectors, busier or quieter by the hour of the day."
[[features]]
  title = "Sky and weather"
  text = "Volumetric clouds with their shadows on the ground, rain and snow in gusts, drifts, puddles and ice laid out by the weather."
[[features]]
  title = "Biomes"
  text = "Vegetation and ground cover follow the biomes baked with the world."
+++

The simulator is where every part of the workflow meets. Vehicles from the Vehicle Editor run on
worlds from the Scenery Editor, both described by the Open Specification and run by the open-source
core.

It is a Godot Engine game built from the core and the plugins it needs. The physics of the vehicles,
the cabs and the formats they come in are plugins, so the simulator does not carry one fixed model of
the railway.
