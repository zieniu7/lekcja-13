$(document).ready(function () {
	const existingUsers = ['admin', 'test', 'janek']

	$.validator.addMethod(
		'checkUsername',
		function (value) {
			return !existingUsers.includes(value.toLowerCase())
		},
		'Ta nazwa użytkownika już istnieje'
	)

	$('#registerForm').validate({
		rules: {
			name: {
				required: true,
				minlength: 2,
			},
			email: {
				required: true,
				email: true,
			},
			username: {
				required: true,
				minlength: 3,
				checkUsername: true,
			},
			age: {
				required: true,
				digits: true,
				min: 18,
			},
			password: {
				required: true,
				minlength: 6,
			},
			confirmPassword: {
				required: true,
				equalTo: '#password',
			},
		},
		messages: {
			name: {
				required: 'Imię jest wymagane',
				minlength: 'Imię musi mieć co najmniej 2 znaki',
			},
			email: {
				required: 'Email jest wymagany',
				email: 'Podaj poprawny adres email',
			},
			username: {
				required: 'Nazwa użytkownika jest wymagana',
				minlength: 'Minimum 3 znaki',
				checkUsername: 'Ten login jest już zajęty',
			},
			age: {
				required: 'Wiek jest wymagany',
				digits: 'Wiek musi być liczbą',
				min: 'Musisz mieć co najmniej 18 lat',
			},
			password: {
				required: 'Hasło jest wymagane',
				minlength: 'Hasło musi mieć minimum 6 znaków',
			},
			confirmPassword: {
				required: 'Powtórz hasło',
				equalTo: 'Hasła muszą być identyczne',
			},
		},
		submitHandler: function () {
			alert('Formularz poprawny – wysłano!')
		},
	})
})
