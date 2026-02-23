module.exports = (sequelize, DataTypes) => {
    const UserGamification = sequelize.define('UserGamification', {
        user_id: { type: DataTypes.INTEGER, primaryKey: true },
        total_points: { type: DataTypes.INTEGER, defaultValue: 0 },
        current_level: { type: DataTypes.INTEGER, defaultValue: 1 },
        badges_earned: { type: DataTypes.JSON, defaultValue: [] }
    }, { underscored: true, tableName: 'User_Gamification' });

    return UserGamification;
};