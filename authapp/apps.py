from django.apps import AppConfig


# class AuthConfig(AppConfig):
#     name = 'authapp'
#Without this step, the signal won't run.
class AuthappConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'authapp'

    def ready(self):
        import authapp.signals