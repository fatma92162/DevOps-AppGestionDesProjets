
pipeline {
    agent any

    stages {
        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'docker build -t gestion-backend:latest .'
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

