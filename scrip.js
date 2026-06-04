let currentSlide = 1;
        const totalSlides = 6;
        let slideUnlocked = false;

        // Preguntas de respaldo en caso de que fallen (Para cambiar la pregunta sin cambiar de tema)
        const preguntasRespaldo = {
            1: {
                texto: " ¿Quién procesa y guarda la página web central?",
                opciones: [
                    { texto: "A) El Servidor", correct: true, msg: "¡Al fin! El servidor aloja y procesa los recursos." },
                    { texto: "B) Mi teclado inalámbrico", correct: false, msg: "Sigues adivinando. Concéntrate en la exposición." }
                ]
            },
            2: {
                texto: " ¿Qué componente inicia siempre la comunicación?",
                opciones: [
                    { texto: "A) El Cliente", correct: true, msg: "Correcto, el cliente siempre toma la iniciativa." },
                    { texto: "B) El cable de luz", correct: false, msg: "Falsa alarma analítica. Regresa a poner atención." }
                ]
            },
            3: {
                texto: " ¿Cuál de estos es un protocolo seguro de transferencia web?",
                opciones: [
                    { texto: "A) HTTPS", correct: true, msg: "¡Correcto! La S final significa Secure." },
                    { texto: "B) Bluetooth de corto alcance", correct: false, msg: "No. Bluetooth no transfiere hipertexto en la gran WAN." }
                ]
            },
            4: {
                texto: " Los fierros, componentes físicos y gabinetes del servidor son:",
                opciones: [
                    { texto: "A) Hardware", correct: true, msg: "Exacto, lo físico tangible es Hardware." },
                    { texto: "B) Ideas abstractas", correct: false, msg: "Sigues en la Matrix. Es Hardware real." }
                ]
            },
            5: {
                texto: "En el flujo de María, ¿quién interactúa directamente con la pantalla?",
                opciones: [
                    { texto: "A) El Usuario final", correct: true, msg: "¡Muy bien! El usuario inicia todo tocando la interfaz." },
                    { texto: "B) El disco duro interno de la BD", correct: false, msg: "Mal. El usuario no toca los discos del DataCenter." }
                ]
            }
        };

        const nombresArchivos = {
            1: "src / 01_concepto_general.js",
            2: "src / 02_ejemplo_practico.js",
            3: "src / 03_componentes_y_red.js",
            4: "src / 04_anatomia_servidor.js",
            5: "src / 05_flujo_comunicacion.js",
            6: "src / 06_bibliografia_final.js"
        };

        function desbloquearSistema() {
            document.getElementById('welcome-screen').style.display = 'none';
            document.getElementById('editor-interface').style.display = 'block';
        }

        function evaluarRespuesta(id, esCorrecto, mensaje) {
            const logBox = document.getElementById(`log-${id}`);
            const btnNext = document.getElementById('next-trigger');
            const body = document.getElementById('root-body');

            logBox.style.display = "block";
            logBox.className = "console-log";

            if (esCorrecto) {
                logBox.classList.add("log-success");
                logBox.innerHTML = `>>> [SUCCESS]: ${mensaje}`;
                slideUnlocked = true;
                btnNext.classList.add("unlocked");
                btnNext.disabled = false;
            } else {
                logBox.classList.add("log-error");
                logBox.innerHTML = `>>> [ERROR]: ${mensaje}`;
                
                // Parpadeo de error en pantalla
                body.classList.add("system-glitch");
                setTimeout(() => body.classList.remove("system-glitch"), 200);

                // CAMBIAR PREGUNTA AUTOMÁTICAMENTE SIN CAMBIAR DE TEMA
                setTimeout(() => {
                    cambiarPreguntaDefectuosa(id);
                }, 2000);
            }
        }

        function cambiarPreguntaDefectuosa(id) {
            const backup = preguntasRespaldo[id];
            if (!backup) return;

            document.getElementById(`q-text-${id}`).innerHTML = backup.texto;
            const optionsContainer = document.getElementById(`options-${id}`);
            
            // Reemplazar botones por la pregunta de respaldo
            optionsContainer.innerHTML = `
                <button class="btn-option" onclick="evaluarRespuesta(${id}, ${backup.opciones[0].correct}, '${backup.opciones[0].msg}')">${backup.opciones[0].texto}</button>
                <button class="btn-option" onclick="evaluarRespuesta(${id}, ${backup.opciones[1].correct}, '${backup.opciones[1].msg}')">${backup.opciones[1].texto}</button>
            `;
            document.getElementById(`log-${id}`).style.display = "none";
        }

        function avanzarPestaña() {
            if (!slideUnlocked) return; // Bloqueado si no respondieron bien

            // Ocultar actual
            document.getElementById(`slide-${currentSlide}`).classList.remove("active");
            
            // Avanzar index
            currentSlide++;
            
            // Mostrar nueva diapositiva
            document.getElementById(`slide-${currentSlide}`).classList.add("active");

            // Actualizar datos del header del IDE
            document.getElementById('file-tab-name').innerText = nombresArchivos[currentSlide];
            document.getElementById('progress-indicator').innerText = `MÓDULO: ${currentSlide} / 6`;

            // Resetear estado del botón siguiente
            slideUnlocked = false;
            const btnNext = document.getElementById('next-trigger');
            btnNext.classList.remove("unlocked");
            btnNext.disabled = true;

            // Ocultar botonera si llegamos al cierre
            if (currentSlide === totalSlides) {
                document.getElementById('nav-zone').style.display = "none";
            }
        }