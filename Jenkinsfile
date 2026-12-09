
pipeline {
    agent any

    stages {

        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'mvn clean package -DskipTests'
                    sh 'docker build -t gestion-backend:latest .'
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarQubeScanner'

                    withSonarQubeEnv('SonarQube') {
                        sh """
                             export SONAR_TOKEN="\$SONAR_AUTH_TOKEN"
 set +x
curl -sS -u "\$SONAR_AUTH_TOKEN:" http://localhost:9000/api/authentication/validate
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=DevOps-AppGestionDesProjets \
                            -Dsonar.projectName=DevOps-AppGestionDesProjets \
                            -Dsonar.sources=backend/src \
                            -Dsonar.java.binaries=backend/target/classes
                        """
                    }
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'docker build -t gestion-frontend:latest .'
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose -p devops-appgestiondesprojets up -d'
            }
        }
    }
}
