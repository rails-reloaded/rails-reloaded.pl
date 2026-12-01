+++
title = "Open-Source Core Platform"
short = "Core"
kind = "Open"
layout = "product"
weight = 6
step = "Platform"
tagline = "What every railway simulation needs, as an open-source core."
keywords = ["Weather Simulation", "Scenery Streaming", "Vehicle Servers", "Lua Scripting", "Plugins", "GDExtension", "Multiplatform"]
description = "The Rails Reloaded core is an open-source C++ GDExtension for Godot Engine: vehicles, cabs, tracks, traction, signalling, sceneries, scenarios and Lua scripts, extended by plugins."
screen = "core"
caption = "Modules of the core"
repo = "core_repo"
[[features]]
  title = "Servers"
  text = "Servers for vehicles, cabs, the player and cameras; tracks, traction and signalling; sceneries, scenarios and Lua scripts."
[[features]]
  title = "Plugins"
  text = "Everything specific to one simulation — its vehicles and physics, file formats, sceneries, cabs and rendering — is a plugin compiled into the same library."
[[features]]
  title = "Godot native"
  text = "A C++ GDExtension with a GDScript addon. The API reference is shown in the Godot editor's help."
[[features]]
  title = "Tested"
  text = "A test harness and a test project come with the core."
+++

The core is the shared base of the simulator and both editors. A game is built from the core and
the plugins it needs, so the same platform can carry different simulations.

The core is developed in the open on GitHub.
