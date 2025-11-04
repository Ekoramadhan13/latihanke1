const express = require('express');
const app = express();
const port = 3000;
const db = require('./models');
const dagang = require('./models/dagang');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log('Server started on port 3000');

});

db.sequelize.sync()
     .then((result) =>{
    app.listen(3000, () => {
    console.log('Server started');
     })
})
    .catch((err) => {
     console.log(err);

})

app.post('/dagang', async (req, res) => {
  const data = req.body;

  try {
    const dagang = await db.dagang.create(data);
    res.send(dagang);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.get('/dagang', async (req, res) => {
    try {
        const dagang = await db.dagang.findAll();
        res.send(dagang);
    } catch (error) {
        res.send({ message: error.message });
    }
});

app.put('/dagang/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    try {
        const dagang = await db.dagang.findByPk(id);
        if (!dagang) {
            return res.status(404).send({ message: 'dagang not found' });
        }
        await dagang.update(data);
        res.send({ message: 'dagang berhasil diupdate', dagang });
    } catch (error) {
        res.send({ message: error.message });
    }
});

app.delete('/dagang/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const dagang = await db.dagang.findByPk(id);
    if (!dagang) {
        return res.status(404).send({ message: 'dagang not found' });
    }
    await dagang.destroy();
    res.send({ message: 'dagang berhasil dihapus' });
    } catch (error) {
        res.status(500).send(err)
    }
});

db.sequelize
  .authenticate()
  .then(() => db.sequelize.sync())
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running at: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error(' Database connection error:', err);
    process.exit(1);
  });
