import { ref, computed, type Ref } from 'vue'
import { defineStore } from 'pinia'

export interface Vehicle {
  uid: string
  year: number
  brand: string
  model: string
  vin: string
  odo: number
  cost: number
  price: number
}

type EditVehicleById = Partial<Vehicle> & Pick<Vehicle, 'uid'>
type VehicleOptions = Omit<Vehicle, 'uid'>

const exampleVehicles = [
  {
    uid: '0166548',
    year: 2018,
    brand: 'Mazda',
    model: 'CRX',
    vin: 'JM3KE2BE4D0166548',
    odo: 76523,
    cost: 10000,
    price: 14500,
  },
  {
    uid: 'A187621',
    year: 2012,
    brand: 'Honda',
    model: 'Accord',
    vin: '1HGCP2F32CA187621',
    odo: 120823,
    cost: 5000,
    price: 8500,
  },
  {
    uid: 'X933088',
    year: 2020,
    brand: 'Toyota',
    model: 'Tundra',
    vin: '5TFDY5F19LX933088',
    odo: 65523,
    cost: 9000,
    price: 15500,
  },
]

export const useInventoryStore = defineStore('inventory', () => {
  const vehicles: Ref<Array<Vehicle>> = ref(exampleVehicles)

  const selectedVehicle: Ref<Vehicle> = ref(null)

  function getVehicle(uid: string): Vehicle {
    return vehicles.value.filter((vehicle) => vehicle.uid === uid)[0]
  }

  function addVehicle(newVehicle: Vehicle) {
    vehicles.value.push(newVehicle)
  }

  function deleteVehicle(uid: string) {
    vehicles.value = vehicles.value.filter((vehicle) => vehicle.uid != uid)
  }

  function editVehicle(vehicleChanges: EditVehicleById) {
    const prevData: Vehicle = getVehicle(vehicleChanges.uid)
    const changes: VehicleOptions = vehicleChanges
    let vehicle: Vehicle = getVehicle(vehicleChanges.uid)
    vehicle = { ...prevData, ...changes }
  }

  return { vehicles, selectedVehicle, getVehicle, addVehicle, deleteVehicle, editVehicle }
})
