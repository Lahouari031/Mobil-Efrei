
const { Sequelize } = require('sequelize');
const env = process.env.NODE_ENV || 'development';
const config = require('../config/config.js')[env];

const sequelize = new Sequelize(config.database, config.username, config.password, config);

const db = {
  User: require('./user')(sequelize),
  Destination: require('./destination')(sequelize),
  Tip: require('./tip')(sequelize),
  Comment: require('./comment')(sequelize),
  Like: require('./like')(sequelize),
  UrgentAlert: require('./urgentAlert')(sequelize),
  Video: require('./video')(sequelize),
};

const { User, Destination, Tip, Comment, Like, UrgentAlert, Video } = db;
Destination.hasMany(Tip, { foreignKey: 'destinationId', as: 'tips', onDelete: 'CASCADE' });
Tip.belongsTo(Destination, { foreignKey: 'destinationId', as: 'destination' });

Destination.hasMany(Comment, { foreignKey: 'destinationId', as: 'comments', onDelete: 'CASCADE' });
Comment.belongsTo(Destination, { foreignKey: 'destinationId', as: 'destination' });

User.hasMany(Comment, { foreignKey: 'userId', as: 'comments', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'author' });

User.belongsToMany(Comment, { through: Like, foreignKey: 'userId', otherKey: 'commentId', as: 'likedComments' });
Comment.belongsToMany(User, { through: Like, foreignKey: 'commentId', otherKey: 'userId', as: 'likers' });
Comment.hasMany(Like, { foreignKey: 'commentId', as: 'likes', onDelete: 'CASCADE' });
Like.belongsTo(Comment, { foreignKey: 'commentId' });
Like.belongsTo(User, { foreignKey: 'userId' });

Destination.hasMany(UrgentAlert, {
  foreignKey: 'destinationId',
  as: 'urgentAlerts',
  onDelete: 'CASCADE',
});

UrgentAlert.belongsTo(Destination, {
  foreignKey: 'destinationId',
  as: 'destination',
});

Destination.hasMany(Video, { foreignKey: 'destinationId', as: 'videos', onDelete: 'CASCADE' });
Video.belongsTo(Destination, { foreignKey: 'destinationId', as: 'destination' });

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
