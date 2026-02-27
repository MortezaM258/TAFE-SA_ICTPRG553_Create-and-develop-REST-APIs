import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Lecturer extends BaseModel {
  // Primary key for the lecturer table
  @column({ isPrimary: true })
  declare id: number

  // Lecturer's first name
  @column({ columnName: 'FirstName' })
  declare FirstName: string

  // Lecturer's last name
  @column({ columnName: 'LastName' })
  declare LastName: string

  // Lecturer's email address
  @column({ columnName: 'EmailAddress' })
  declare EmailAddress: string

  // Record creation timestamp
  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  // Record update timestamp
  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}