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
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=DevOps-AppGestionDesProjets \
                            -Dsonar.projectName=DevOps-AppGestionDesProjets \
                            -Dsonar.sources=backend/src \
                            -Dsonar.java.binaries=backend/target/classes \
                            -Dsonar.token=\${SONAR_AUTH_TOKEN}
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
