---
kind: individual
category: Individual detailed-design project
title: Multi-Domain Life-Support Power and Control Simulation
shortTitle: Life-Support Power and Control
summary: >-
  An individual Simulink/Simscape design coupling power conversion with
  electrical, water, atmospheric-gas, thermal, mechanical and humidity
  regulation for a future ocean habitat.
role: Designer and modeller of the individually submitted detailed design
methods:
  - MATLAB/Simulink
  - Simscape Electrical
  - Simscape Fluids
  - Closed-loop control
featured: true
order: 2
---
<!-- editor:section id="life-engineering-challenge" kind="standard" hidden="false" -->
## Engineering Challenge
<!-- editor:block id="block75d7dbfdeb154fb0be2c7ad2cf870f6e" type="paragraph" hidden="false" -->

<!-- editor:block id="life-model-scope" type="paragraph" hidden="false" -->

<!-- editor:block id="blockca06a8d1370642c4bf793ff94947dafc" type="image" hidden="false" width="100" -->
![Image](./images/overall-private-09453346.png)
Overall Model
<!-- editor:block id="life-explanation-1" type="paragraph" hidden="false" -->

<!-- editor:section id="life-coupled-architecture" kind="standard" hidden="false" -->
## Coupled System Architecture
<!-- editor:block id="life-loop-overview" type="paragraph" hidden="false" -->

<!-- editor:block id="life-device-data" type="paragraph" hidden="false" -->

<!-- editor:block id="life-link-pump" type="paragraph" hidden="false" -->

<!-- editor:block id="life-link-cabin" type="paragraph" hidden="false" -->

<!-- editor:section id="life-control-strategy" kind="standard" hidden="false" -->
## Control Strategy
<!-- editor:block id="life-control-layers" type="paragraph" hidden="false" -->
Supervisory feedback from oxygen, carbon-dioxide, water level, temperature and dew point produces enable signals and setpoints. The lower layer uses feedforward, PI correction, filtering and PWM to regulate the 180 V bus and actuator power. This is model control logic, not a real-time controller claim.
<!-- editor:block id="life-supervisory" type="paragraph" hidden="false" -->

<!-- editor:block id="life-execution" type="paragraph" hidden="false" -->

<!-- editor:block id="life-split-reason" type="paragraph" hidden="false" -->

<!-- editor:section id="life-source-test" kind="standard" hidden="false" -->
## Power Generation
<!-- editor:block id="life-domain-coupling" type="paragraph" hidden="false" -->
The model couples electrical, rotational-mechanical, moist-air and thermal, gas-concentration and water-inventory behaviour. A disturbed 690 V three-phase source feeds a DC link and a regulated 180 V life-support bus. The conversion model includes current limiting, a pre-charge path, filtering, DC-link buffering and PWM-controlled buck conversion. Represented loads cover water intake, SWRO desalination, recovery and distribution, oxygen generation, carbon-dioxide removal, HVAC and humidity management; some are equivalent process loads rather than physical devices.
<!-- editor:block id="life-series-rl" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-ac-disturbance" type="image" hidden="false" width="100" -->
![](./images/ac-disturbance-c6e2238f.png)
<!-- editor:block id="life-explanation-2" type="paragraph" hidden="false" -->

<!-- editor:block id="life-source-measurements" type="paragraph" hidden="false" -->

<!-- editor:section id="life-power-path" kind="standard" hidden="false" -->
## Power Conversion
<!-- editor:block id="life-bus-start" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-rectifier-buck" type="image" hidden="false" width="100" -->
![](./images/rectifier-buck-ed5cab00.png)
<!-- editor:block id="life-explanation-3" type="paragraph" hidden="false" -->

<!-- editor:block id="life-two-bucks" type="paragraph" hidden="false" -->

<!-- editor:section id="life-buck-loop" kind="standard" hidden="false" -->
## DC Link to 180 V Buck PWM Control System
<!-- editor:block id="life-buck-feedforward" type="paragraph" hidden="false" -->

<!-- editor:block id="life-buck-command" type="paragraph" hidden="false" -->

<!-- editor:block id="block3e053178b0f54fde9468d160f6923bd2" type="image" hidden="false" width="100" -->
![Image](./images/180v-ac-pwm-fb6a7d5f.png)
180 V DC Bus Buck Converter Closed-Loop PWM Control System
<!-- editor:block id="life-explanation-7" type="paragraph" hidden="false" -->

<!-- editor:block id="life-bus-trace" type="paragraph" hidden="false" -->
Under the documented disturbance and load-switching sequence, the simulated 180 V bus remained close to its reference while DC-link voltage and current changed. The reported traces also cover motor speed, gas states, cabin temperature, dew point, water level and PWM signals; no exact ripple, settling-time or universal-stability claim is made.
<!-- editor:block id="life-img-bus-response" type="image" hidden="false" width="100" -->
![](./images/bus-response-8fa01005.png)
<!-- editor:block id="life-explanation-13" type="paragraph" hidden="false" -->

<!-- editor:section id="life-water-treatment" kind="standard" hidden="false" -->
## Water Desalination, Distribution, Intake and Recovery Systems
<!-- editor:block id="life-water-design" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-pump-motors" type="image" hidden="false" width="100" -->
![](./images/pump-motors-fb55799a.png)
<!-- editor:block id="life-explanation-4" type="paragraph" hidden="false" -->

<!-- editor:block id="life-water-account" type="paragraph" hidden="false" -->

<!-- editor:block id="blockf144bfcd6448445a8440f35a3686c2eb" type="image" hidden="false" width="100" -->
![Image](./images/water-control-478cf5b4.png)
Water Desalination, Distribution, Intake and Recovery Pump Control System
<!-- editor:block id="life-explanation-9" type="paragraph" hidden="false" -->

<!-- editor:section id="life-water-switching" kind="standard" hidden="false" -->
## Water Control Subsystem
<!-- editor:block id="life-tank-schedule" type="paragraph" hidden="false" -->

<!-- editor:block id="life-clock" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-pump-speeds" type="image" hidden="false" width="100" -->
![](./images/pump-speeds-f84db4ee.png)
<!-- editor:block id="life-explanation-17" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-freshwater-cycle" type="image" hidden="false" width="100" -->
![](./images/freshwater-cycle-2d1af72d.png)
<!-- editor:block id="life-explanation-18" type="paragraph" hidden="false" -->

<!-- editor:section id="life-electrolyser" kind="standard" hidden="false" -->
## O₂ Generation
<!-- editor:block id="life-gas-balance" type="paragraph" hidden="false" -->

<!-- editor:block id="life-oxygen-demand" type="paragraph" hidden="false" -->

<!-- editor:block id="block3765f880ee14457789b15c77fdecca0d" type="image" hidden="false" width="100" -->
![Image](./images/o2-control-03334bc2.png)
O2/CO2 Management Control System (a) Simulink/Simscape implementation of the O2/CO2 management control system. (b) CO2 removal system control logic. (c) O2 electrolyser hysteresis control logic.
<!-- editor:block id="life-explanation-8" type="paragraph" hidden="false" -->

<!-- editor:section id="life-carbon-removal" kind="standard" hidden="false" -->
## CO₂ Removal Fan
<!-- editor:block id="life-air-fan" type="paragraph" hidden="false" -->

<!-- editor:block id="life-speed-feedback" type="paragraph" hidden="false" -->

<!-- editor:block id="life-carbon-return" type="paragraph" hidden="false" -->

<!-- editor:section id="life-thermal-hvac" kind="standard" hidden="false" -->
## HVAC
<!-- editor:block id="life-temperature" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-moist-air" type="image" hidden="false" width="100" -->
![](./images/moist-air-04a0c367.png)
<!-- editor:block id="life-explanation-6" type="paragraph" hidden="false" -->

<!-- editor:section id="life-humidity" kind="standard" hidden="false" -->
## Humidity Management System
<!-- editor:block id="life-targets" type="paragraph" hidden="false" -->
Documented model targets are water inventory 600–1200 L, desalination about 1200 L/day, oxygen 20.5–21.5%, carbon dioxide near 400 ppm, cabin temperature 15–30 °C and dew point below 12 °C. They are targets, not experimental outcomes.
<!-- editor:block id="life-dehumidifier" type="paragraph" hidden="false" -->

<!-- editor:block id="block00a75a8f216148d39a5af729a9ca91f5" type="image" hidden="false" width="100" -->
![Image](./images/hvac-control-fc34f9dd.png)
HVAC and Humidity Management Control System
<!-- editor:block id="life-explanation-10" type="paragraph" hidden="false" -->

<!-- editor:block id="life-condensation" type="paragraph" hidden="false" -->

<!-- editor:section id="life-simulation-evidence" kind="standard" hidden="false" -->
## Simulation Evidence
<!-- editor:block id="life-response-test" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-cabin-response" type="image" hidden="false" width="100" -->
![](./images/cabin-response-d52c1617.png)
<!-- editor:block id="life-explanation-19" type="paragraph" hidden="false" -->

<!-- editor:block id="life-combined-response" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-environment-power" type="image" hidden="false" width="100" -->
![](./images/environment-power-51e9fffd.png)
<!-- editor:block id="life-explanation-14" type="paragraph" hidden="false" -->

<!-- editor:block id="life-power-summary" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-source-load-power" type="image" hidden="false" width="100" -->
![](./images/source-load-power-6fd5447c.png)
<!-- editor:block id="life-explanation-11" type="paragraph" hidden="false" -->

<!-- editor:section id="life-model-limitations" kind="standard" hidden="false" -->
## Model Limitations and Next Steps
<!-- editor:block id="life-energy-ratio" type="paragraph" hidden="false" -->
For the documented model configuration, the cumulative simulated input-output energy ratio is approximately 97.6%. This is a cumulative simulated input-output energy ratio, not measured physical-system or converter efficiency. Some average-value converter elements in the model use fixed idealised 100% efficiency settings. Instantaneous ratios can exceed unity when DC-link and buffer capacitors release stored energy; the report does not interpret this as physical efficiency above one.
<!-- editor:block id="life-power-comparison" type="paragraph" hidden="false" -->

<!-- editor:block id="life-img-energy-ratio" type="image" hidden="false" width="100" -->
![](./images/energy-ratio-eb6165a7.png)
<!-- editor:block id="life-explanation-24" type="paragraph" hidden="false" -->

<!-- editor:block id="life-future-fidelity" type="paragraph" hidden="false" -->
The model retains rated-point device models and empirical gains. Higher-fidelity manufacturer maps, detailed SWRO and HVAC process models, thermal ports, ageing, fault modes and experimental validation remain future work; the present evidence does not establish hardware performance or validated digital-twin fidelity.
