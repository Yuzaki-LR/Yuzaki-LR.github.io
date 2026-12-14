---
kind: team
category: Integrated Design Project
title: Future Ocean Habitat
shortTitle: Future Ocean Habitat
summary: >-
  I led a team of six in designing an offshore research base for eight crew
  members. The design supports long-term habitation and research without shore
  power and with limited resupply by ship. The base supports seabed surveys and
  mining at a depth of 4,000 m, as well as direct ocean carbon capture. During
  normal operation, the living quarters are heated with waste heat recovered
  from the servers in the underwater data centre.
role: Team Leader and Project Lead · Technical Lead · Team Coordinator
methods:
  - AutoCAD
  - Electrical load analysis
  - Thermal modelling
  - MATLAB
thumbnail: ./images/habitat-assembly.png
featured: true
order: 1
---
<!-- editor:section id="foh-role-contribution" kind="contribution" hidden="false" -->
## Project Leadership and Technical Contributions
<!-- editor:block id="foh-role-summary" type="paragraph" hidden="false" -->
I coordinated the project from site selection through to system integration and conducted the final review of all six subsystems. **I led the design of four subsystems**: energy (electrical and thermal); communications, monitoring and control; the underwater data centre (UDC); and life support.
<!-- editor:block id="block0a2fd2a6f1b8462b9ac5a74249260551" type="paragraph" hidden="false" -->
The computer-aided design (CAD) model below shows the overall layout of the base and the locations of key components. It covers energy, life support, control and communications, the UDC, direct ocean carbon capture and seabed mining. The base comprises a surface platform and a submerged section. The surface platform is used primarily for growing crops and also houses the carbon capture and power generation equipment. The living quarters and the UDC are located primarily below the surface.
<!-- editor:block id="foh-overview" type="image" hidden="false" width="100" -->
![CAD overview with red arrows linking the surface power platform, underwater living quarters, servers and seabed equipment to detailed views.](./images/electrical-layout.png)
The red arrows link the equipment locations in the assembly drawing to the detailed views. The two green units at the lower right represent the server groups (17). The pump and heat exchanger (18) below them cool the servers.
<!-- editor:block id="foh-interfaces" type="paragraph" hidden="false" -->
When power is scarce, limiting UDC computing capacity frees power for life support but reduces the waste heat available to the living quarters. A separate thermal management system must then recover heat from equipment outside the UDC to heat the base. The base also requires seven days of basic heating if either the heating system or the power supply fails. I therefore designed the power supply and heating systems in conjunction with the UDC power requirements. Cooling capacity determines how much computing capacity can remain in service, while heat demand determines how much waste heat is recovered. An independent backup heat source maintains heating when the servers shut down.
<!-- editor:block id="foh-integration" type="image" hidden="false" width="100" -->
![Block diagram linking the structural, energy, life support and control systems to the carbon capture, data centre and mining modules.](./images/master-system.png)
For the UDC, the blue arrows indicate the supply of electricity from the distribution system to the servers. The red arrows trace two paths for server heat. Part is recovered for space heating, and the seawater cooling system removes the remainder.
<!-- editor:block id="block1d45455abec9442cbd5e2bd1a6504d41" type="paragraph" hidden="false" -->
The diagram above shows how energy flows between the subsystems of the base.
<!-- editor:section id="foh-design-context" kind="standard" hidden="false" -->
## Site selection, overall layout and design of the main living quarters
<!-- editor:block id="foh-design-overview" type="paragraph" hidden="false" -->
The crew must live and conduct research underwater, maintain inspection vehicles and support seabed operations. We screened the designated sea area using water depth, seabed slope, currents, temperature, salinity, the distribution of seabed organisms and the boundaries established under international seabed mining policies. We then excluded areas subject to environmental protection or operating permit restrictions. We selected a candidate area in the Pacific Ocean with a radius of approximately 25 km, centred near **13.5° N, 129.7° W**.
<!-- editor:block id="foh-depths" type="paragraph" hidden="false" -->
Photovoltaic panels occupy the surface platform, with wave energy converters arranged around its perimeter. We placed the living quarters underwater to reduce crew exposure to wind and waves. The UDC is designed for a depth of **150 m**, whereas the mining equipment operates on the seabed at approximately **4.6 km**.
<!-- editor:block id="foh-assembly" type="image" hidden="false" width="100" -->
![Three-dimensional assembly showing the circular deck, four columns, square pontoon, lift shaft and living quarters below.](./images/habitat-assembly.png)
Four columns connect the circular deck to the square pontoon. The central lift shaft provides crew access between the surface platform and the underwater living quarters.
<!-- editor:block id="foh-lift" type="image" hidden="false" width="42" -->
![Cross-section of the lift shaft and enlarged detail of the internal ring stiffeners.](./images/lift-section.png)
The enlarged view at the lower right shows the wall of the lift shaft. We spaced ring stiffeners evenly along the inner wall to limit deformation under external water pressure.
<!-- editor:block id="foh-pods" type="image" hidden="false" width="58" -->
![Plan view of the peripheral cylindrical modules and a section through a watertight bulkhead.](./images/pod-bulkheads.png)
The left panel shows the cylindrical modules around the perimeter of the living quarters. The watertight bulkheads on the right prevent seawater from spreading from a damaged compartment into adjacent compartments.
<!-- editor:block id="block9553329e3de346f6904ec7d0b15c0aae" type="paragraph" hidden="false" -->
We incorporated redundancy into the design to protect the crew. The base uses a large submerged structure suspended below the surface to maintain stability in extreme waves and storms. Multiple seals and compartmentalisation limit flooding to the affected areas in the event of damage. Most systems consist of removable, replaceable modules. For example, crew modules can be hoisted to the surface via the platform for repairs or routine maintenance. We also provided a kitchen, a recreation room, a medical room and warm lighting to support the physical and mental well-being of the crew.
<!-- editor:section id="foh-life-support" kind="standard" hidden="false" -->
## Life support: fresh water, oxygen and seven days of emergency reserves
<!-- editor:block id="foh-water-air" type="paragraph" hidden="false" -->
The eight crew members require approximately **160 litres** of water per day for drinking, food preparation and cleaning. Including agriculture, oxygen production by electrolysis and heating, the total daily demand is approximately **1,004 litres**. The direct ocean carbon capture system produces substantial quantities of fresh water. I allocated part of this water directly to daily crew use to reduce electrical demand and maintenance requirements. I sized the desalination system to meet the full water demand of the base. A 20% margin gives a design output of approximately **1,205 litres per day**. At full output, the desalination system can supply approximately 201 litres per day to the reserve tank after meeting daily demand.
<!-- editor:block id="foh-water-reserve" type="paragraph" hidden="false" -->
Personal washing and cleaning generate approximately 148 litres of greywater per day. At a recovery rate of 90%, treatment provides about 133 litres for greenhouse irrigation and cleaning. Drinking water and reclaimed water are stored separately. In case of water production failure, we provided an emergency distillation unit and sized the reserve tank for seven days of essential drinking water.
<!-- editor:block id="foh-seawater-ro" type="image" hidden="false" width="50" -->
![Colour-coded arrows show the seawater inlet, fresh water outlet and brine discharge in the reverse osmosis unit.](./images/reverse-osmosis.png)
The red arrow marks the seawater inlet. Under pressure, fresh water passes through the reverse osmosis membrane and leaves along the yellow arrow, while brine follows the blue arrow.
<!-- editor:block id="foh-oxygen" type="image" hidden="false" width="50" -->
![CAD drawing of the electrolyser showing the fresh water inlet and separate oxygen and hydrogen outlets.](./images/oxygen-generation.png)
The upper pipe supplies purified fresh water to the electrolyser. Oxygen leaves through the outlet on the left, while hydrogen leaves separately on the right.
<!-- editor:block id="foh-air-control" type="paragraph" hidden="false" -->
**Cabin air quality and humidity.** The electrolyser produces oxygen from purified water. Surplus oxygen is stored in cylinders sized for at least seven days of emergency demand. Oxygen concentrations in all compartments are maintained between 20% and 20.5%. An absorption unit removes the carbon dioxide exhaled by the crew, while ventilation limits local accumulation. We direct the recovered carbon dioxide to the greenhouse for vegetable cultivation. The dehumidification system targets a dew point below 12 °C to prevent condensation on cold surfaces.
<!-- editor:section id="foh-technical-highlights" kind="standard" hidden="false" -->
## Power generation from three complementary sources
<!-- editor:block id="foh-energy-design" type="paragraph" hidden="false" -->
I calculated a steady-state load of **1.5 MW** for the base. To maintain system stability, the distribution system must also accommodate a peak load of approximately **3 MW**. The offshore base has no shore power connection. Photovoltaic generation ceases after sunset, calm seas reduce wave energy availability, and severe storms may force wave energy converters to shut down. I therefore selected three sources with complementary output profiles across different sea states and times of day: solar photovoltaics, wave energy and ocean thermal energy conversion (OTEC).
<!-- editor:block id="foh-source-mix" type="paragraph" hidden="false" -->
**Solar photovoltaics and wave energy** reduce the load on the OTEC plant. Calculations indicate that the photovoltaic panels would cover nearly half the surface platform. The deck array is designed to generate 7.2 MWh per day, equivalent to an average power of 0.30 MW over a full day. The 16 point-absorber wave energy converters are arranged in four groups around the base. Together, they target an average output of approximately 1 MW to the grid and can supply power at night when waves are present. We designed a lithium-ion battery bank and a supercapacitor system to accommodate emergency peaks in demand and the complete loss of generation. The battery bank is sized to supply critical life support systems for seven days if all generating units shut down.
<!-- editor:block id="foh-equipment" type="image" hidden="false" width="47" -->
![Section through the surface platform showing rows of batteries beneath the photovoltaic modules.](./images/battery-bank.png)
The red circle labelled 1 marks the lithium-ion battery bank beneath the deck. The photovoltaic panels occupy the space above the deck.
<!-- editor:block id="foh-deck" type="image" hidden="false" width="53" -->
![Plan view of the energy deck showing the photovoltaic array, OTEC plant and wave energy converters outside the platform.](./images/generation-deck.png)
The plan view shows the radial arrangement of photovoltaic panels (3) on the deck and wave energy converters (4) around the platform. The deck also accommodates the OTEC unit (2), fuel cells (5) and hydrogen storage (6).
<!-- editor:block id="foh-sizing" type="paragraph" hidden="false" -->
**Ocean thermal energy conversion** provides the main source of electricity for the base and maintains a stable supply under cloudy skies and in calm seas. Warm surface seawater vaporises a working fluid. The vapour drives a turbine before cold deep seawater condenses it. Pumping both seawater streams requires substantial power, leaving only 1.29 MW of net output from an initial gross output of 2.00 MW.
<!-- editor:block id="foh-otec-iteration" type="paragraph" hidden="false" -->
I adjusted the pipe diameters and design flow rates iteratively and recalculated the pumping power required for heat exchange. After **11 iterations**, the required gross output converged to **2.298 MW**. Subtracting 0.729 MW for pumping and 0.069 MW for auxiliary equipment yielded a net output of **1.500 MW**.
<!-- editor:block id="foh-balance" type="image" hidden="false" width="53" -->
![Gross power in blue and net power in orange converge to 2.298 MW and 1.500 MW, respectively, after 11 iterations.](./images/otec-power.png)
The blue curve represents gross power and the orange curve represents net power. The difference of approximately 0.8 MW at convergence accounts for the power consumed by the pumps and auxiliary equipment.
<!-- editor:block id="fohimgotec01" type="image" hidden="false" width="47" -->
![Logarithmic plot of the absolute error in net power against iteration number.](./images/otec-convergence.png)
The vertical axis shows the absolute difference between net output and the 1.5 MW target. After 11 iterations, the error fell from approximately 207,000 W to 1.44 W.
<!-- editor:block id="foh-dispatch-model" type="paragraph" hidden="false" -->
To assess whether generation could meet demand under different environmental conditions, I held the load at 1.5 MW in MATLAB and simulated **six operating conditions for 24 hours each**. Daytime dispatch prioritised photovoltaic and wave power, with the model allowing the OTEC unit to reduce its output to 0.60 MW. After sunset, wave power and OTEC supplied the load together. During extreme storms, photovoltaic and wave generation ceased, leaving the OTEC unit to supply the entire 1.5 MW load.
<!-- editor:block id="foh-dispatch" type="image" hidden="false" width="100" -->
![Six time series with a common power target, showing OTEC in blue, wave power in orange and photovoltaic power in yellow.](./images/energy-dispatch.png)
The blue, orange and yellow curves represent OTEC, wave and photovoltaic power, respectively. In the lower-left panel, the orange and yellow curves fall as the storm approaches. The blue curve rises as the OTEC unit compensates for the decline in wave and photovoltaic generation.
<!-- editor:section id="foh-power-network" kind="standard" hidden="false" -->
## Microgrid: maintaining power to critical loads
<!-- editor:block id="foh-electrical-path" type="paragraph" hidden="false" -->
Reliable power distribution is essential to the operation of the base. A single feeder fault and a base-wide power shortage require different responses. To provide redundancy against local faults, I designed a **6.6 kV dual-bus system** with a bus-tie switch. Independent feeders supply the **690 V** distribution boards through step-down transformers. Once the faulty section is isolated, critical equipment can draw power from the other bus.
<!-- editor:block id="block0c02959259814397844dff2c7ed2efd0" type="paragraph" hidden="false" -->
The diagram below shows the power distribution logic and the flow of energy between system levels. It distinguishes critical life support systems from lower-priority systems and identifies the backup power paths.
<!-- editor:block id="foh-electric" type="image" hidden="false" width="100" -->
![Power flow diagram with three generation paths at the top, battery charging and discharging on the right and six load branches at the bottom.](./images/energy-flow.png)
The blue arrows show how all three sources feed the same dual-bus system. The three circuit breakers in the dashed red box at the lower right allow the mining, computing and carbon capture loads to be disconnected individually during a power shortage.
<!-- editor:block id="foh-power-buffer" type="paragraph" hidden="false" -->
**Power regulation over seconds to hours.** Instantaneous power demand can reach two to three times the rated power of a subsystem. I therefore connected supercapacitors in parallel with the UDC and carbon capture loads to buffer abrupt changes in demand. Lithium iron phosphate batteries maintain supply and smooth power fluctuations during source transfers following a supply fault or when high-power equipment is reconnected. The baseline configuration comprises 20 modules of 500 kWh each, with a **total rated capacity of 10 MWh**.
<!-- editor:block id="foh-power-reserve" type="paragraph" hidden="false" -->
**Seven days of backup power for critical loads.** The size and cost of lithium iron phosphate batteries led us to supplement them with a second energy reserve. We use surplus electricity to produce hydrogen by electrolysis and store it for later use. The fuel cell backup calculation covers oxygen production (6 kW), desalination (7.5 kW), and communications and monitoring (30 kW). With a 30% power margin, the three loads require **56.6 kW**, equivalent to approximately **9.50 MWh** over seven days. Allowing for conversion losses and a 10% fuel margin gives a hydrogen storage requirement of approximately **600 kg**.
<!-- editor:block id="foh-microgrid-design" type="paragraph" hidden="false" -->
**During a sustained power shortage**, the system sheds loads in stages according to the severity of the risk. On receiving a storm warning, the system increases battery reserves and defers non-urgent tasks. As the deficit grows, it disconnects mining loads first, limits UDC computing capacity next and then reduces carbon capture operations to the minimum safe standby level. At the highest risk level, only life support, safety, communications and control systems retain power. Once voltage, frequency and stored energy reserves recover, the system restores loads progressively in reverse order.
<!-- editor:block id="block630bd3d8f85e4b73985578b5090cdf12" type="paragraph" hidden="false" -->
The single-line diagram below shows the generating units, the dual-bus distribution network and the energy storage equipment. It identifies the parallel supercapacitors that buffer peak loads and the switching devices that disconnect critical and non-critical systems.
<!-- editor:block id="foh-grid" type="image" hidden="false" width="100" -->
![Single-line diagram of the 6.6 kV dual-bus system, with generators on the left, batteries and fuel cells on the right and critical loads below.](./images/dual-bus-grid.png)
For the life support system at the lower left, two transformers connect to the red and blue buses, respectively. If one feeder fails, the other can supply the load once the faulty feeder is isolated.
<!-- editor:section id="foh-systems" kind="standard" hidden="false" -->
## Two-layer control of the underwater habitat
<!-- editor:block id="foh-safety-boundary" type="paragraph" hidden="false" -->
Life support, power supply and cooling depend on one another. Each system must regulate its equipment in real time, while power shortages and local faults require a coordinated response across the base. I therefore designed a two-layer architecture with **a lower layer for autonomous control within each zone** and **an upper layer for centralised supervision and control**. Both layers operate within the base, allowing it to function autonomously if external communications fail.
<!-- editor:block id="foh-local-cabinet" type="paragraph" hidden="false" -->
**Lower layer: autonomous control within each zone (dashed yellow box at the top of the diagram below).** I specified a separate control cabinet for each subsystem. In the seawater cooling loop of the UDC, for example, a programmable logic controller (PLC) compares the measured flow rate with the setpoint. It adjusts pump speed and valve opening accordingly, then uses flow feedback to refine both settings. The local cabinet maintains closed-loop control even if communication with the upper layer fails.
<!-- editor:block id="foh-main-cabinet" type="paragraph" hidden="false" -->
**Upper layer: centralised supervision and control (dashed blue box below).** The main control cabinet is in the control centre within the underwater habitation module. It collects operating logs and alarms from each zone over a wired network and can independently read sensors to cross-check the data. During a power shortage, it prioritises life support, control and communications while restricting non-essential consumption. Each zone continues to regulate its own equipment within its allocated power limit.
<!-- editor:block id="foh-system" type="image" hidden="false" width="100" -->
![Functional flow diagram linking local control, supervisory control, communications, sensors and the underwater vehicle docking interface.](./images/systems-flow.png)
Black arrows indicate the direction of data flow. The lower layer reports equipment status. The upper layer classifies alarms, selects the operating mode and issues control requirements. The lower layer acts on these requirements and reports the outcome. The ‘Shore Control Centre’ on the left exchanges information with the base through the communications subsystem in the dashed green box. Real-time control of underwater equipment takes place within the base.
<!-- editor:block id="foh-local-ai" type="paragraph" hidden="false" -->
**Fault isolation and backup protection.** Once water ingress in an electrical compartment is confirmed, the local cabinet immediately cuts power to the affected equipment and isolates the area. This protective action requires no prior instruction from the main cabinet. The main cabinet coordinates the remaining zones to maintain essential power and prevent the fault from spreading. If a local controller fails but communications and control power remain available, the main cabinet can issue protective commands in a predefined sequence. If communications also fail, hardwired safety interlocks connecting sensors directly to actuators can still provide local protection.
<!-- editor:block id="foh-modes" type="paragraph" hidden="false" -->
**Alarm severity and operating mode transitions.** From left to right, the diagram below shows normal operation without an alarm, an advisory, a warning and an emergency. Yellow denotes local protective actions and blue denotes coordination by the control centre. Operators can activate the artificial intelligence (AI) system in the upper layer to predict battery health and obtain recommendations on generation settings and maintenance. In an emergency, it advises operators on how to maintain life support.
<!-- editor:block id="foh-state" type="image" hidden="false" width="100" -->
![Diagram showing local and supervisory actions in four columns: no alarm, L1, L2 and L3.](./images/control-modes.png)
An advisory (L1) increases monitoring and reporting frequency for the affected parameters while the system remains in normal mode (M1). A warning (L2) triggers degraded operation (M2) and restricts non-essential loads. The upper arrow shows that an emergency (L3), such as water ingress into an electrical compartment, can trigger a direct transition from M1 to emergency mode (M3). The red arrow at the bottom indicates that leaving M3 requires joint confirmation by at least two authorised personnel.
<!-- editor:section id="foh-acoustic-links" kind="standard" hidden="false" -->
## Underwater communications, surface relays and vehicle docking
<!-- editor:block id="foh-traffic" type="paragraph" hidden="false" -->
Control cabinets within the base exchange data over a wired network. Seabed mining robots and underwater vehicles, by contrast, must maintain communications while moving. Because radio signals attenuate rapidly in seawater, I selected acoustic links for long-range transmission of operating data and control commands. As vehicles approach the base, higher-rate optical links provide docking guidance and data transfer.
<!-- editor:block id="foh-link-budget" type="paragraph" hidden="false" -->
**Range and data rate of the acoustic link.** A seabed mining robot requires approximately 8 kbit/s to report operating parameters. Transmitting one 15 kB thumbnail per minute requires a further 2 kbit/s on average. The calculated net data rate of a direct 4 km acoustic link was only **7.84 kbit/s**, below the required 10 kbit/s. I divided the path into eight hops of 500 m each. Allowing for separate reception and transmission intervals at each relay, I estimated an end-to-end net data rate of **10.6 kbit/s**.
<!-- editor:block id="foh-relay" type="image" hidden="false" width="100" -->
![The relay receives the acoustic signal through a transducer, equalises and decodes it, then queues the data packets for retransmission.](./images/acoustic-relay.png)
The yellow boxes show signal processing within the acoustic relay. The receiver converts acoustic signals into electrical signals, reduces noise, decodes and checks the data, then forwards packets in order of priority. The grey box shows how the relay monitors its own power supply and temperature.
<!-- editor:block id="foh-shore" type="paragraph" hidden="false" -->
**Surface platform and external communications.** The surface buoy receives equipment status reports, alarms and mission summaries from the underwater base via an acoustic link. It communicates with external parties by satellite. When bandwidth is limited, the system suspends survey file transfers and prioritises alarms, commands and command execution reports. If the link is close to failure, it transmits only alarms and the equipment status information needed for emergency contact.
<!-- editor:block id="foh-gateway" type="image" hidden="false" width="65" -->
![CAD detail of the antenna on the surface platform and the relay buoy alongside it.](./images/surface-gateway.png)
The antenna on the surface platform (1) and the relay buoy (2) provide external connectivity. The buoy links the underwater communications network to the surface wireless network.
<!-- editor:block id="foh-subsea" type="image" hidden="false" width="35" -->
![Vertical CAD view of the underwater relay path beneath the platform.](./images/subsea-relay.png)
The red outline labelled 3 marks the locations of the underwater relays. Successive relays receive and retransmit acoustic signals to extend the range between the underwater base and the surface buoy.
<!-- editor:block id="foh-vehicle-service" type="paragraph" hidden="false" -->
**Return and servicing of underwater vehicles.** I designed a dedicated underwater docking chamber (moon pool) with at least five berths. It provides charging, data transfer and servicing for autonomous underwater vehicles (AUVs) used for inspection and remotely operated vehicles (ROVs) used for repairs.
<!-- editor:block id="foh-dock" type="image" hidden="false" width="100" -->
![Seven stages of docking and departure: acoustic approach, optical alignment, mechanical capture, isolation and drainage, servicing, pressure equalisation and departure.](./images/vehicle-docking.png)
The upper row shows the docking sequence from left to right. Within 50 m of the entrance, a vehicle switches to an optical link for precise alignment if the optical path is clear. The outer hatch can open only when the vehicle is less than 3 m away, its identity has been verified and all opening conditions are met. The lower row shows servicing, reflooding for pressure equalisation and departure from right to left.
<!-- editor:block id="foh-innerbay" type="image" hidden="false" width="100" -->
![Optical docking interface and cross-section of the moon pool showing the robotic arm, buffer chamber and maintenance workshop.](./images/moonpool.png)
The left panel shows the optical communications interface outside the chamber. On the right, the vehicle enters the buffer chamber, where a robotic arm captures and secures it. Once the outer hatch closes and the buffer chamber drains, the vehicle moves into the workshop along the blue arrow.
<!-- editor:section id="foh-udc-capacity" kind="standard" hidden="false" -->
## Computing workloads and cooling design for the underwater data centre
<!-- editor:block id="foh-udc-purpose" type="paragraph" hidden="false" -->
I chose to analyse monitoring data on site to detect equipment anomalies promptly and reduce dependence on external communications. The UDC comprises **20 compute servers**, each with eight H200 graphics processing units (GPUs). Four servers detect equipment anomalies, eight monitor structural safety, analyse energy consumption and forecast environmental changes, and the remaining eight provide AI services to the crew.
<!-- editor:block id="foh-udc-design" type="paragraph" hidden="false" -->
**Design basis for cooling.** At 700 W per GPU, the 160 GPUs require 112 kW. Other server components account for an estimated 40 kW, and storage and networking equipment require a further 40 kW, bringing the total to 192 kW. To allow for expansion, I set the continuous power limit for the computing equipment at **250 kW**. As almost all electrical input becomes heat, the cooling system must also remove 250 kW continuously.
<!-- editor:block id="foh-udc-flow" type="image" hidden="false" width="100" -->
![UDC functional flow diagram showing workload scheduling at the bottom, fault monitoring above it, and the cooling, heating and water supply paths at the top.](./images/udc-flow.png)
The dashed green box at the bottom shows how computing tasks are allocated and executed. The blue arrows above trace two paths for server heat: recovery for space heating and rejection to seawater. In the central dashed blue box, the controller uses sensor data to detect cooling faults and then activates standby equipment or limits the electrical power drawn by the servers.
<!-- editor:block id="foh-server-cad" type="paragraph" hidden="false" -->
**Power regulation following pump failure.** The standby pump starts automatically if the main pump fails. If the coolant mass flow rate returns to the design value of 11.96 kg/s, the servers can continue operating at full load. If the flow rate recovers to only about 9.6 kg/s, the controller caps the total power drawn by the servers at **200 kW** to keep heat generation within the available cooling capacity.
<!-- editor:block id="foh-servers" type="image" hidden="false" width="100" -->
![Plan view of the server compartment showing two server groups, hot and cold water pipes, heat exchangers and a standby seawater line.](./images/udc-server-plan.png)
The drawing illustrates the pipework for four servers arranged in two groups. The groups connect in parallel to the supply and return pipes, allowing one group to receive coolant while the other undergoes maintenance. The duty and standby pipes for seawater loop C run side by side beneath the compartment wall.
<!-- editor:block id="foh-fault-outcome" type="paragraph" hidden="false" -->
**Cooling during short periods of high demand.** If the total power drawn by the servers rises from 250 kW to 750 kW for 10 minutes, the cooling system must absorb an additional 300 MJ of heat. For an allowable water temperature rise of 5 °C, the buffer tank requires an effective volume of approximately **14.4 m³**. If the high load persists beyond 10 minutes, the system limits power to the computing equipment.
<!-- editor:section id="foh-udc-recovery" kind="standard" hidden="false" -->
## Server heat recovery, space heating and emergency thermal storage
<!-- editor:block id="foh-heat-demand" type="paragraph" hidden="false" -->
At a depth of 150 m, the seawater temperature is approximately 10 °C. Maintaining a cabin temperature of 21 °C requires about 11 kW of heat, while domestic hot water requires a further 1 kW on average. The combined demand of **12 kW** represents only 4.8% of the design cooling capacity of the UDC. I therefore prioritised space heating and domestic hot water when allocating recovered server heat. Surplus heat replenishes the emergency thermal store before any remaining heat is rejected to seawater.
<!-- editor:block id="foh-udc-path" type="paragraph" hidden="false" -->
**Server cooling and space heating.** Water warms from 40 °C to 45 °C as it flows through the server cold plates. A heat exchanger transfers this heat to the heating loop, raising the return water temperature from 33 °C to 43 °C. The two water circuits remain hydraulically isolated.
<!-- editor:block id="fohimgudc001" type="image" hidden="false" width="100" -->
![Three heat exchangers connect four loops serving the server cold plates, space heating, seawater heat rejection and domestic hot water.](./images/udc-cooling.png)
Server cooling loop A is shown on the right. Heat exchanger AB transfers heat to loop B on the left for space heating, thermal storage and preheating domestic water in loop D. Heat exchanger AC at the bottom transfers the remaining heat to seawater loop C.
<!-- editor:block id="foh-udc-sink" type="paragraph" hidden="false" -->
**Heat rejection when heating demand falls.** Once the thermal store reaches its design temperature and the base no longer requires heating, the seawater loop must remove the entire heat load. For seawater warming from 10 °C to 14 °C, removing 250 kW requires a flow rate of **14.93 kg/s**.
<!-- editor:block id="foh-heatpipes" type="image" hidden="false" width="100" -->
![CAD section showing redundant heating pipes, the domestic hot water tank, the living quarters and a detail of heat exchanger BD.](./images/udc-recovery.png)
The left panel shows the heating pipe and its standby line passing through the compartment wall. The right panel shows an enlarged view of the heat exchanger beside the domestic hot water tank. Recovered server heat preheats domestic water to 40 °C before a heat pump raises it to 60 °C for storage.
<!-- editor:block id="foh-seven-day-heat" type="paragraph" hidden="false" -->
**Seven days of emergency heating.** At the normal heat demand of 12 kW, seven days of continuous heating require 2,016 kWh. I allowed a 20% margin and specified a thermal storage capacity of **2,420 kWh**. Replenishing this reserve within 24 hours requires approximately 101 kW of thermal power. Including the concurrent heating demand brings the required heating capacity to **113 kW**.
<!-- editor:block id="foh-tank" type="image" hidden="false" width="100" -->
![Cross-section showing the thermal storage tank beneath the compartment containing the parallel pipes.](./images/heat-store.png)
The cross-section shows the thermal storage tank at the bottom of the habitation module. If the heat supply fails, the tank delivers stored heat to the living quarters through the pipes above it.
<!-- editor:section id="foh-habitat-thermal" kind="standard" hidden="false" -->
## Backup heating during a shutdown of the underwater data centre
<!-- editor:block id="foh-heat-switch" type="paragraph" hidden="false" -->
When the UDC shuts down for maintenance, server waste heat is no longer available. To maintain space heating and domestic hot water independently, I designed the equipment cooling loop of the energy system to serve as a backup heat source. In normal operation, this loop cools the unit that removes carbon dioxide from seawater, batteries, power converters and other equipment. Its design heat rejection capacity is approximately **1.6 MW**.
<!-- editor:block id="foh-heat" type="image" hidden="false" width="100" -->
![Functional flow diagram for thermal management of the base, showing assessment of UDC status, heating paths, water tanks and fault monitoring.](./images/heat-flow.png)
At the top, the controller checks whether the UDC is supplying heat to determine whether to activate the backup space heating and domestic hot water loops. The dashed blue box below shows the fault response. The controller uses sensor data to identify faults, isolates faulty equipment, switches to standby equipment and reports the outcome to the base control centre.
<!-- editor:block id="foh-heat-pump" type="paragraph" hidden="false" -->
**Backup heating capacity.** Cooling water leaves the equipment at approximately 35 °C, below the 43 °C required for space heating. I therefore incorporated a heat pump to raise the supply temperature. At a coefficient of performance of 3, the heat pump draws 37.7 kW of electricity and extracts 75.3 kW of heat from the cooling water. Even when the UDC shuts down completely, the **113 kW** thermal output can meet the normal heating demand of the entire base and replenish emergency heat reserves within 24 hours.
<!-- editor:block id="foh-thermal-redundancy" type="paragraph" hidden="false" -->
**Redundant cooling circuits.** I provided two heat rejection circuits, one in service and one on standby. If the main circuit fails, the standby circuit takes over cooling while the thermal storage tank maintains heating during the changeover.
<!-- editor:block id="foh-plant" type="image" hidden="false" width="100" -->
![Thermal management schematic for the base showing the seawater heat exchanger in beige and the emergency heat recovery path in green.](./images/habitat-heat.png)
In this diagram, loop A on the right cools equipment outside the UDC. The green heat exchanger AC and the heat pump transfer heat to the space heating loop C on the left. Heat exchanger CD preheats domestic water in loop D. Heat exchanger AB at the bottom transfers the remaining heat to seawater loop B.
<!-- editor:block id="foh-design-scope" type="paragraph" hidden="false" -->
I have omitted a detailed discussion of the remaining systems and structures because I did not lead their design.
