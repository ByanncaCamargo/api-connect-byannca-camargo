const data = require('../data/connectData');

function createUser(req, res) {
    const { nome, email } = req.body;

    if (!nome) {
        return res.status(400).json({
            error: 'O nome é obrigatório'
        });
    }

    if (!email) {
        return res.status(400).json({
            error: 'O e-mail é obrigatório'
        });
    }

    const user = {
        id: data.nextId++,
        nome,
        email
    };

    data.users.push(user);

    res.status(201).json({
        data: user
    });
}

function getUsers(req, res) {
    res.status(200).json({
        data: data.users
    });
}

function getUserById(req, res) {
    const id = Number(req.params.id);
    const user = data.users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            error: 'Usuário não encontrado'
        });
    }

    res.status(200).json({
        data: user
    });
}

module.exports = {
    createUser,
    getUsers,
    getUserById
};